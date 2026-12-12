import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { buildNotificationEmail, clientIp, countLinks, hashIp, isBotSubmission, sanitise, validate } from "@/lib/inquiries";

type SubmitResult = { ok: true } | { ok: false; code: "invalid" | "rate_limited" | "server" };
const DEV_HASH_SALT = "cdk-inquiry-development-only-salt";
const genericNotifyError = "Email notification could not be delivered.";
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function recipientsFrom(value: string | undefined): string[] | null {
  if (!value) return null;
  const recipients = value.split(",").map((address) => address.trim());
  if (recipients.length < 1 || recipients.length > 5 || recipients.some((address) => !validEmail.test(address))) return null;
  return recipients;
}

function validFrom(value: string | undefined): value is string {
  if (!value || /[\r\n]/.test(value)) return false;
  const email = value.match(/<([^<>]+)>$/)?.[1] ?? value;
  return validEmail.test(email.trim());
}

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      if (!data || typeof data !== "object" || Array.isArray(data)) return { ok: false, code: "invalid" };
      const candidate = data as Record<string, unknown>;
      const message = sanitise(candidate.message);
      if (isBotSubmission({
        honeypot: typeof candidate.website === "string" ? candidate.website : "",
        startedAt: typeof candidate.startedAt === "number" ? candidate.startedAt : Number.NaN,
        now: Date.now(),
        linkCount: countLinks(message),
      })) return { ok: true };

      const validation = validate(candidate);
      if (!validation.ok) return { ok: false, code: "invalid" };
      const inquiry = validation.value;

      let salt = process.env["INQUIRY_HASH_SALT"];
      if (!salt) {
        if (process.env["NODE_ENV"] === "production") {
          console.warn("INQUIRY_HASH_SALT is not configured.");
          return { ok: false, code: "server" };
        }
        console.warn("INQUIRY_HASH_SALT is not configured; using development-only fallback.");
        salt = DEV_HASH_SALT;
      }

      const ipHash = await hashIp(clientIp(getRequestHeaders()), salt);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      const [perIp, overall] = await Promise.all([
        supabaseAdmin.from("inquiries").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since),
        supabaseAdmin.from("inquiries").select("id", { count: "exact", head: true }).gte("created_at", since),
      ]);
      if (perIp.error || overall.error) {
        console.error("Inquiry rate limit check failed.");
        return { ok: false, code: "server" };
      }
      if ((perIp.count ?? 0) >= 5 || (overall.count ?? 0) >= 30) return { ok: false, code: "rate_limited" };

      const { data: inserted, error: insertError } = await supabaseAdmin
        .from("inquiries")
        .insert({ ...inquiry, ip_hash: ipHash })
        .select("id")
        .single();
      if (insertError || !inserted) {
        console.error("Inquiry could not be stored.");
        return { ok: false, code: "server" };
      }

      const apiKey = process.env["RESEND_API_KEY"];
      const notifyTo = recipientsFrom(process.env["INQUIRY_NOTIFY_TO"]);
      const from = process.env["INQUIRY_FROM"];
      let notifyError: string | null = null;

      if (!apiKey || !notifyTo || !validFrom(from)) {
        notifyError = genericNotifyError;
      } else {
        const email = buildNotificationEmail(inquiry);
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({ from, to: notifyTo, subject: email.subject, text: email.body, reply_to: inquiry.email }),
            signal: controller.signal,
          });
          if (!response.ok) notifyError = genericNotifyError;
        } catch {
          notifyError = genericNotifyError;
        } finally {
          clearTimeout(timeout);
        }
      }

      if (notifyError) {
        const { error } = await supabaseAdmin.from("inquiries").update({ notify_error: notifyError }).eq("id", inserted.id);
        if (error) console.error("Inquiry notification failure could not be recorded.");
      } else {
        const { error } = await supabaseAdmin.from("inquiries").update({ notified_at: new Date().toISOString(), notify_error: null }).eq("id", inserted.id);
        if (error) console.error("Inquiry notification status could not be recorded.");
      }

      return { ok: true };
    } catch {
      console.error("Inquiry submission failed.");
      return { ok: false, code: "server" };
    }
  });

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ContactMap } from "@/components/site/ContactMap";
import { CONTACT } from "@/data/collections";
import { validate, type InquiryErrors, type InquiryFieldError } from "@/lib/inquiries";
import { submitInquiry } from "@/lib/inquiries.functions";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: [
      { title: "Contact Us — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "Contact CDK Integrated Industries: Sagamu Interchange, Lagos–Ibadan Expressway, Ogun State. Phone +234 906 206 9918 · sales@cdkindustries.com.",
      },
      { property: "og:title", content: "Contact CDK Integrated Industries" },
      {
        property: "og:description",
        content: "Phones, email and address for CDK porcelain tiles, Nigeria.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ContactPage,
});

type FormStatus = "idle" | "submitting" | "success" | "error";
const successBody = "Thank you. Your message has been received and the CDK team will be in touch.";
const privacyLine = "We use the details you send only to respond to your enquiry.";
const fieldErrorText: Record<InquiryFieldError, string> = {
  required: "This field is required.",
  too_long: "This field is longer than allowed.",
  invalid_email: "Enter a valid email address.",
  invalid_type: "Choose a valid enquiry type.",
  unknown_collection: "Choose a valid collection.",
  invalid_value: "Enter a valid value.",
};

function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorCode, setErrorCode] = useState<"rate_limited" | "server" | null>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const startedAt = useRef(Date.now());
  const website = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const set = (key: keyof typeof values) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (Object.keys(errors).length) {
      const validation = validate({ type: "contact", ...next });
      setErrors(validation.ok ? {} : validation.errors);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate({ type: "contact", ...values, source_path: window.location.pathname });
    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setErrorCode(null);
    try {
      const result = await submitInquiry({
        data: {
          ...validation.value,
          website: website.current?.value ?? "",
          startedAt: startedAt.current,
        },
      });
      if (result.ok) setStatus("success");
      else {
        setErrorCode(result.code === "rate_limited" ? "rate_limited" : "server");
        setStatus("error");
      }
    } catch {
      setErrorCode("server");
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <PageHero page="contact-us">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Contact</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Contact us today
            <br />
            <span className="italic text-ink-foreground/80">to schedule a consultation.</span>
          </h1>
        </div>
      </PageHero>

      <section className="bg-background py-24">
        <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">01 — Reach CDK</p>
            <div className="mt-8 space-y-px bg-border">
              <div className="bg-surface p-6">
                <p className="eyebrow">Phone</p>
                {CONTACT.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="mt-2 block font-display text-2xl tabular-nums hover:underline">
                    {phone}
                  </a>
                ))}
              </div>
              <div className="bg-surface p-6">
                <p className="eyebrow">Email</p>
                <a href={`mailto:${CONTACT.email}`} className="mt-2 block font-display text-2xl hover:underline">
                  {CONTACT.email}
                </a>
              </div>
              <div className="bg-surface p-6">
                <p className="eyebrow">Address</p>
                <address className="mt-2 text-[14.5px] leading-relaxed not-italic text-foreground/85">
                  {CONTACT.addressLines.map((line) => (
                    <span key={line}>{line}<br /></span>
                  ))}
                </address>
              </div>
            </div>
            <ContactMap />
            <p className="mt-8 text-[13px] leading-relaxed text-muted-foreground">
              Factory and head office at Sagamu Interchange, Ogun State — open Monday to
              Friday, 8am–5pm; Saturday, 8am–2pm.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {status === "success" ? (
              <div ref={successRef} tabIndex={-1} className="border border-ink-foreground/20 bg-ink p-10 text-ink-foreground focus:outline-none">
                <p className="eyebrow !text-ink-foreground/60">Thank you</p>
                <p className="mt-4 font-display text-2xl leading-snug">{successBody}</p>
              </div>
            ) : (
              <>
                {status === "error" && (
                  <div role="alert" className="mb-5 border border-destructive/40 p-5 text-sm leading-relaxed">
                    {errorCode === "rate_limited"
                      ? "Too many enquiries have been sent. Please wait and try again, or contact CDK sales at "
                      : "We could not send your enquiry. Please try again, or contact CDK sales at "}
                    <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    {" or "}
                    <a className="underline" href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}>{CONTACT.phones[0]}</a>.
                  </div>
                )}
                <form noValidate onSubmit={submit} className="border border-border p-8 md:p-10">
                  <p className="eyebrow">02 — Send a message</p>
                  <h2 className="mt-4 font-display text-3xl leading-tight">Tell us about your project.</h2>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" name="name" required maxLength={100} value={values.name} error={errors.name} onChange={set("name")} />
                    <Field label="Email" name="email" type="email" required maxLength={254} value={values.email} error={errors.email} onChange={set("email")} />
                    <Field label="Phone" name="phone" type="tel" maxLength={40} value={values.phone} error={errors.phone} onChange={set("phone")} />
                    <div className="sm:col-span-2">
                      <label className="eyebrow" htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        maxLength={3000}
                        value={values.message}
                        onChange={set("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        placeholder="Project, location, quantities, timeline…"
                        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] outline-none placeholder:text-muted-foreground focus:border-ink"
                      />
                      {errors.message && <p id="message-error" className="mt-1 text-sm text-destructive">{fieldErrorText[errors.message]}</p>}
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                    <input ref={website} type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  <button type="submit" disabled={status === "submitting"} className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-60">
                    {status === "submitting" ? "Sending…" : "Send message"} <span aria-hidden>→</span>
                  </button>
                  <p className="mt-5 text-xs text-muted-foreground">{privacyLine}</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Field({ label, name, type = "text", required, maxLength, value, error, onChange }: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength: number;
  value: string;
  error?: InquiryFieldError;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label className="eyebrow" htmlFor={name}>{label}{required && <span className="text-clay"> *</span>}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] outline-none focus:border-ink"
      />
      {error && <p id={errorId} className="mt-1 text-sm text-destructive">{fieldErrorText[error]}</p>}
    </div>
  );
}

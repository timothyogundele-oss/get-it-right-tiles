import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CONTACT } from "@/data/collections";
import { validate, type InquiryErrors, type InquiryFieldError } from "@/lib/inquiries";
import { submitInquiry } from "@/lib/inquiries.functions";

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

export function DatasheetForm({ collection }: { collection: string }) {
  const [values, setValues] = useState({ name: "", practice: "", email: "", location: "", brief: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorCode, setErrorCode] = useState<"rate_limited" | "server" | null>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const startedAt = useRef(Date.now());
  const website = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status === "success") successRef.current?.focus(); }, [status]);

  const set = (key: keyof typeof values) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [key]: event.target.value };
    setValues(next);
    if (Object.keys(errors).length) {
      const validation = validate({ type: "datasheet", name: next.name, company: next.practice, email: next.email, location: next.location, message: next.brief || `Datasheet request for ${collection}.` });
      setErrors(validation.ok ? {} : validation.errors);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const collectionSlug = window.location.pathname.split("/").filter(Boolean).at(-1) ?? "";
    const message = values.brief || `Datasheet request for ${collection}.`;
    const validation = validate({ type: "datasheet", name: values.name, company: values.practice, email: values.email, location: values.location, message, collection_slug: collectionSlug, source_path: window.location.pathname });
    if (!validation.ok) { setErrors(validation.errors); return; }
    setErrors({});
    setStatus("submitting");
    setErrorCode(null);
    try {
      const result = await submitInquiry({ data: {
        ...validation.value,
        website: website.current?.value ?? "",
        startedAt: startedAt.current,
      } });
      if (result.ok) setStatus("success");
      else { setErrorCode(result.code === "rate_limited" ? "rate_limited" : "server"); setStatus("error"); }
    } catch {
      setErrorCode("server");
      setStatus("error");
    }
  };

  if (status === "success") return <div ref={successRef} tabIndex={-1} className="border border-ink-foreground/20 bg-ink p-10 text-ink-foreground focus:outline-none"><p className="eyebrow !text-ink-foreground/60">Thank you</p><p className="mt-4 font-display text-2xl leading-snug">{successBody}</p></div>;

  return <>
    {status === "error" && <div role="alert" className="mb-5 border border-destructive/40 p-5 text-sm leading-relaxed">
      {errorCode === "rate_limited" ? "Too many enquiries have been sent. Please wait and try again, or contact CDK sales at " : "We could not send your enquiry. Please try again, or contact CDK sales at "}
      <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>{" or "}<a className="underline" href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}>{CONTACT.phones[0]}</a>.
    </div>}
    <form noValidate onSubmit={submit} className="border border-border bg-bone p-8 text-bone-foreground md:p-10">
      <p className="eyebrow">Request datasheet · {collection}</p>
      <h3 className="mt-4 font-display text-3xl leading-tight">Send the technical pack.</h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" placeholder="Jane Architect" required maxLength={100} value={values.name} error={errors.name} onChange={set("name")} />
        <Field label="Practice" name="practice" placeholder="Studio name" maxLength={150} value={values.practice} error={errors.company} onChange={set("practice")} />
        <Field label="Email" name="email" type="email" placeholder="you@practice.com" required maxLength={254} value={values.email} error={errors.email} onChange={set("email")} />
        <Field label="Project location" name="location" placeholder="Lagos, NG" maxLength={150} value={values.location} error={errors.location} onChange={set("location")} />
        <div className="sm:col-span-2">
          <label className="eyebrow !text-bone-foreground/70" htmlFor="brief">Project brief</label>
          <textarea id="brief" name="brief" rows={3} maxLength={3000} placeholder="Sector, square metres, target finishes…" value={values.brief} onChange={set("brief")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "brief-error" : undefined} className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink" />
          {errors.message && <p id="brief-error" className="mt-1 text-sm text-destructive">{fieldErrorText[errors.message]}</p>}
        </div>
      </div>
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><input ref={website} type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" disabled={status === "submitting"} className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-60">{status === "submitting" ? "Sending…" : "Request datasheet"} <span aria-hidden>→</span></button>
      <p className="mt-5 text-xs text-muted-foreground">{privacyLine}</p>
    </form>
  </>;
}

function Field({ label, name, type = "text", placeholder, required, maxLength, value, error, onChange }: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean; maxLength: number; value: string; error?: InquiryFieldError; onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const errorId = `${name}-error`;
  return <div>
    <label className="eyebrow !text-bone-foreground/70" htmlFor={name}>{label}{required && <span className="text-clay"> *</span>}</label>
    <input id={name} name={name} type={type} required={required} maxLength={maxLength} placeholder={placeholder} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink" />
    {error && <p id={errorId} className="mt-1 text-sm text-destructive">{fieldErrorText[error]}</p>}
  </div>;
}

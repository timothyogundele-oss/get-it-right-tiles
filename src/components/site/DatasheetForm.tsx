import { useState } from "react";
import { CONTACT } from "@/data/collections";

/**
 * Datasheet request — opens the visitor's email client addressed to CDK sales.
 * (No backend form delivery is claimed: the mail client does the sending.)
 */
export function DatasheetForm({ collection }: { collection: string }) {
  const [values, setValues] = useState({ name: "", practice: "", email: "", location: "", brief: "" });
  const [opened, setOpened] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Datasheet request — ${collection}`);
    const body = encodeURIComponent(
      `Datasheet request — ${collection}\n\nName: ${values.name}\nPractice: ${values.practice}\nEmail: ${values.email}\nProject location: ${values.location}\n\nBrief:\n${values.brief}\n`,
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  if (opened) {
    return (
      <div className="border border-ink-foreground/20 bg-ink p-10 text-ink-foreground">
        <p className="eyebrow !text-ink-foreground/60">Opening your email app</p>
        <p className="mt-4 font-display text-2xl leading-snug">
          Your email client should now open with the request to {CONTACT.email}. If nothing
          happens, write to us directly at{" "}
          <a className="underline" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setOpened(false)}
          className="mt-8 border border-ink-foreground/40 px-6 py-3 text-[12px] uppercase tracking-[0.18em] hover:bg-ink-foreground hover:text-ink"
        >
          ← Edit request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="border border-border bg-bone p-8 text-bone-foreground md:p-10"
    >
      <p className="eyebrow">Request datasheet · {collection}</p>
      <h3 className="mt-4 font-display text-3xl leading-tight">Send the technical pack.</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
        Submitting opens your email app with this request addressed to CDK sales — nothing
        is sent until you press send in your mail client.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" placeholder="Jane Architect" required value={values.name} onChange={set("name")} />
        <Field label="Practice" name="practice" placeholder="Studio name" value={values.practice} onChange={set("practice")} />
        <Field label="Email" name="email" type="email" placeholder="you@practice.com" required value={values.email} onChange={set("email")} />
        <Field label="Project location" name="location" placeholder="Lagos, NG" value={values.location} onChange={set("location")} />
        <div className="sm:col-span-2">
          <label className="eyebrow !text-bone-foreground/70" htmlFor="brief">
            Project brief
          </label>
          <textarea
            id="brief"
            name="brief"
            rows={3}
            placeholder="Sector, square metres, target finishes…"
            value={values.brief}
            onChange={set("brief")}
            className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
      >
        Prepare email request <span aria-hidden>→</span>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="eyebrow !text-bone-foreground/70" htmlFor={name}>
        {label}
        {required && <span className="text-clay"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink"
      />
    </div>
  );
}

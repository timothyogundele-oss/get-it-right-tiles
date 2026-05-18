import { useState } from "react";

export function DatasheetForm({ collection }: { collection: string }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-ink-foreground/20 bg-ink p-10 text-ink-foreground">
        <p className="eyebrow !text-ink-foreground/60">Request received</p>
        <p className="mt-4 font-display text-2xl leading-snug">
          A CDK specialist will respond within one business day with the {collection} datasheet,
          CAD/BIM blocks, and the nearest specifier sample dispatch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="border border-border bg-bone p-8 text-bone-foreground md:p-10"
    >
      <p className="eyebrow">Request datasheet · {collection}</p>
      <h3 className="mt-4 font-display text-3xl leading-tight">
        Send the technical pack.
      </h3>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
        Datasheet, slip &amp; absorption certificates, CAD/BIM blocks, and 100×100 specifier swatches.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" placeholder="Jane Architect" required />
        <Field label="Practice" name="practice" placeholder="Studio name" />
        <Field label="Email" name="email" type="email" placeholder="you@practice.com" required />
        <Field label="Project location" name="location" placeholder="Lagos, NG" />
        <div className="sm:col-span-2">
          <label className="eyebrow !text-bone-foreground/70">Project brief</label>
          <textarea
            name="brief"
            rows={3}
            placeholder="Sector, square metres, target finishes…"
            className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
      >
        Send request <span aria-hidden>→</span>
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
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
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
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ink"
      />
    </div>
  );
}

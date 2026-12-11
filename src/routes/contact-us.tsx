import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CONTACT } from "@/data/collections";
import { ContactMap } from "@/components/site/ContactMap";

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

function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [opened, setOpened] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry — ${values.name || "CDK visitor"}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone}\n\n${values.message}\n`,
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setOpened(true);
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
          {/* Verified contact channels */}
          <div className="md:col-span-5">
            <p className="eyebrow">01 — Reach CDK</p>
            <div className="mt-8 space-y-px bg-border">
              <div className="bg-surface p-6">
                <p className="eyebrow">Phone</p>
                {CONTACT.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="mt-2 block font-display text-2xl tabular-nums hover:underline"
                  >
                    {p}
                  </a>
                ))}
              </div>
              <div className="bg-surface p-6">
                <p className="eyebrow">Email</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-2 block font-display text-2xl hover:underline"
                >
                  {CONTACT.email}
                </a>
              </div>
              <div className="bg-surface p-6">
                <p className="eyebrow">Address</p>
                <address className="mt-2 text-[14.5px] leading-relaxed not-italic text-foreground/85">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l}>
                      {l}
                      <br />
                    </span>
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

          {/* Form — opens the visitor's mail client; no fake success */}
          <div className="md:col-span-6 md:col-start-7">
            {opened ? (
              <div className="border border-ink-foreground/20 bg-ink p-10 text-ink-foreground">
                <p className="eyebrow !text-ink-foreground/60">Opening your email app</p>
                <p className="mt-4 font-display text-2xl leading-snug">
                  Your email client should now open with this message addressed to{" "}
                  {CONTACT.email}. If nothing happens, write to us directly at{" "}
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
                  ← Edit message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="border border-border p-8 md:p-10">
                <p className="eyebrow">02 — Send a message</p>
                <h2 className="mt-4 font-display text-3xl leading-tight">
                  Tell us about your project.
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  Submitting opens your email app with this message addressed to CDK sales —
                  nothing is sent until you press send in your mail client.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="name" required value={values.name} onChange={set("name")} />
                  <Field label="Email" name="email" type="email" required value={values.email} onChange={set("email")} />
                  <Field label="Phone" name="phone" type="tel" value={values.phone} onChange={set("phone")} />
                  <div className="sm:col-span-2">
                    <label className="eyebrow" htmlFor="message">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={set("message")}
                      placeholder="Project, location, quantities, timeline…"
                      className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] outline-none placeholder:text-muted-foreground focus:border-ink"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
                >
                  Prepare email <span aria-hidden>→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="eyebrow" htmlFor={name}>
        {label}
        {required && <span className="text-clay"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] outline-none focus:border-ink"
      />
    </div>
  );
}

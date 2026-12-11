import { Link } from "@tanstack/react-router";
import { ImageSlot } from "@/components/site/ImageSlot";

const doors = [
  {
    n: "I",
    label: "Homeowner",
    title: "Designing a home you intend to keep.",
    body: "Visit a CDK showroom, take samples home, and have your contractor specify against a real datasheet — not a market guess.",
    cta: "Find a showroom",
    imageSlot: "home.audience.homeowner",
  },
  {
    n: "II",
    label: "Architect & Specifier",
    title: "Writing tile into the schedule of finishes.",
    body: "Download datasheets, CAD/BIM blocks, slip and absorption certificates. Order specifier samples direct from the factory.",
    cta: "Open the specifier portal",
    imageSlot: "home.audience.specifier",
  },
  {
    n: "III",
    label: "Distributor & Trade",
    title: "Stocking a brand that doesn’t come back.",
    body: "Apply for CDK trade terms. Consistent supply, protected pricing, marketing assets and showroom support for activated dealers.",
    cta: "Apply for trade terms",
    imageSlot: "home.audience.trade",
  },
];

export function Audience() {
  return (
    <section id="audience" className="bg-ink py-28 text-ink-foreground">
      <div className="max-frame container-edge">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow !text-ink-foreground/60">04 — Choose your door</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.75rem)]">
              Three audiences. Three honest paths.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-ink-foreground/65">
            One funnel does not serve a homeowner, a specifier, and a distributor. We
            stopped pretending it did.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-ink-foreground/15 md:grid-cols-3">
          {doors.map((d) => (
            <div
              key={d.label}
              className="group flex flex-col gap-8 bg-ink p-8 transition-colors hover:bg-bone hover:text-bone-foreground md:p-10"
            >
              <ImageSlot slot={d.imageSlot} className="-mx-8 -mt-8 border-0 md:-mx-10 md:-mt-10" />
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl italic opacity-80">{d.n}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] opacity-70">{d.label}</span>
              </div>
              <h3 className="font-display text-[1.75rem] leading-[1.1]">{d.title}</h3>
              <p className="text-[14px] leading-relaxed opacity-80">{d.body}</p>
              {d.cta === "Find a showroom" ? (
                <Link
                  to="/showrooms"
                  className="mt-auto inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] underline-offset-8 group-hover:underline"
                >
                  {d.cta} <span aria-hidden>→</span>
                </Link>
              ) : (
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em] underline-offset-8 group-hover:underline"
                >
                  {d.cta} <span aria-hidden>→</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

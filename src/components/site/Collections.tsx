import { Link } from "@tanstack/react-router";

const collections = [
  { slug: "pietra", name: "Pietra", desc: "Stone effect", formats: "600×600 · 1200×600 · 1200×1200" },
  { slug: "marmo", name: "Marmo", desc: "Marble effect", formats: "600×1200 · 800×800" },
  { slug: "travertino", name: "Travertino", desc: "Travertine effect", formats: "600×600 · 1200×600" },
  { slug: "cemento", name: "Cemento", desc: "Concrete effect", formats: "600×600 · 1200×600" },
  { slug: "legno", name: "Legno", desc: "Wood effect", formats: "200×1200 · 150×900" },
  { slug: "maxima", name: "Maxima", desc: "Large-format slab", formats: "1600×3200 (6 mm)" },
];

export function Collections() {
  return (
    <section id="collections" className="bg-bone py-28 text-bone-foreground">
      <div className="max-frame container-edge">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">05 — Collections</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)]">
              Six collections.
              <br />
              One standard.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-bone-foreground/75 md:col-span-5 md:col-start-8">
            Each CDK collection is engineered to a single specification ceiling — the
            visual range changes, the body does not. Browse by effect, filter by format,
            request samples in three clicks.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-3">
          {collections.map((c, i) => (
            <Link
              key={c.name}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="group flex items-end justify-between gap-6 bg-bone p-8 transition-colors hover:bg-background md:p-10"
            >
              <div>
                <span className="text-[11px] tabular-nums uppercase tracking-[0.16em] text-muted-foreground">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-4xl">{c.name}</h3>
                <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-muted-foreground">
                  {c.desc}
                </p>
                <p className="mt-6 text-[12.5px] text-bone-foreground/70">{c.formats}</p>
              </div>
              <span
                aria-hidden
                className="text-2xl text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-clay"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

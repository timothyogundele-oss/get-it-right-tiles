import { Link } from "@tanstack/react-router";
import { collections } from "@/data/collections";

export function Collections() {
  return (
    <section id="collections" className="bg-bone py-28 text-bone-foreground">
      <div className="max-frame container-edge">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">05 — Collections</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)]">
              The collections.
              <br />
              <span className="italic text-muted-foreground">One standard.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-bone-foreground/75 md:col-span-5 md:col-start-8">
            Concrete &amp; Stone. Uni. Marble. Rustic Punch. La Pared. Wood. Décor Series.
            Metal Sugar Effect. Multi Pattern. Chrystal. Calacatta Marble — every one on the
            same fully vitrified, fully rectified body. Browse by look, then request samples
            in three clicks.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.name}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="group flex items-end justify-between gap-6 bg-bone p-8 transition-colors hover:bg-background md:p-10"
            >
              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {c.effect}
                </span>
                <h3 className="mt-4 font-display text-4xl">{c.name}</h3>
                <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-muted-foreground">
                  {c.tagline}
                </p>
                <p className="mt-6 text-[12.5px] text-bone-foreground/70">{c.formats.join(" · ")}</p>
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

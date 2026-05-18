import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Marquee } from "@/components/site/Marquee";
import { collections } from "@/data/collections";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — CDK Specification-Grade Porcelain" },
      {
        name: "description",
        content:
          "Six CDK porcelain collections — stone, marble, travertine, concrete, wood, and large-format slab. Engineered to EN 14411 / ISO 13006. Browse by effect, filter by format.",
      },
      { property: "og:title", content: "CDK Collections — Porcelain to specification" },
      {
        property: "og:description",
        content:
          "Stone, marble, travertine, concrete, wood, large-format. One specification ceiling across the range.",
      },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Header band */}
      <section className="relative isolate bg-ink pb-20 pt-40 text-ink-foreground">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Collections</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Six collections.
            <br />
            <span className="italic text-ink-foreground/80">One standard.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            Each CDK collection is engineered to a single specification ceiling — the
            visual range changes, the body does not. Rectified porcelain, ≤ 0.5% absorption,
            PEI Class IV–V, DCOF compliant.
          </p>
        </div>
      </section>

      <Marquee />

      {/* Filterable grid (visual filter row — non-interactive scaffold) */}
      <section className="bg-background py-20">
        <div className="max-frame container-edge">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-border pb-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <span className="text-foreground">All effects</span>
              <span>Stone</span>
              <span>Marble</span>
              <span>Travertine</span>
              <span>Concrete</span>
              <span>Wood</span>
              <span>Slab</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <span className="text-foreground">All formats</span>
              <span>600×600</span>
              <span>1200×600</span>
              <span>1200×1200</span>
              <span>1600×3200</span>
            </div>
          </div>

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="group flex flex-col gap-6 bg-background p-8 transition-colors hover:bg-bone md:p-10"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] tabular-nums uppercase tracking-[0.16em] text-muted-foreground">
                    0{i + 1}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.effect}
                  </span>
                </div>

                <h2 className="font-display text-5xl tracking-tight">{c.name}</h2>

                {/* Finish swatches */}
                <div className="flex gap-2">
                  {c.finishes.map((f) => (
                    <span
                      key={f.code}
                      title={f.name}
                      className="h-7 w-7 border border-border"
                      style={{ background: f.swatch }}
                    />
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-foreground/70">{c.tagline}</p>

                <div className="mt-auto flex items-end justify-between border-t border-border pt-5 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>{c.formats.length} formats · {c.skus.length} SKUs</span>
                  <span
                    aria-hidden
                    className="text-xl text-foreground transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

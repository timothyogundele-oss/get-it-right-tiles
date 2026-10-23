import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Marquee } from "@/components/site/Marquee";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { collections } from "@/data/collections";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "CDK’s porcelain tile collections: Concrete & Stone, Uni, Marble, Rustic Punch, La Pared, Wood, Décor Series, Metal Sugar Effect, Multi Pattern, Chrystal and Calacatta Marble. Fully vitrified, fully rectified.",
      },
      { property: "og:title", content: "CDK Collections — Premium Porcelain Tiles" },
      {
        property: "og:description",
        content:
          "Eleven porcelain tile collections manufactured in Nigeria to ISO 13006 / EN 14411.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CollectionsIndex,
});

const GROUPS = ["All", "Stone & Concrete", "Marble", "Uni", "Wood", "Wall & Décor", "Special"] as const;

function CollectionsIndex() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const visible = group === "All" ? collections : collections.filter((c) => c.group === group);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Header band */}
      <section className="relative isolate bg-ink pb-20 pt-40 text-ink-foreground">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Collections</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Discover CDK&rsquo;s diverse
            <br />
            <span className="italic text-ink-foreground/80">porcelain collections.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            From the modern Uni Collection to the timeless beauty of our Marble Collection,
            the rustic charm of Rustic Punch to the industrial appeal of Concrete &amp; Stone —
            our Wood collection adds warmth, while the Chrystal and Calacatta Marble
            collections exude luxury. Fully vitrified, fully rectified porcelain.
          </p>
        </div>
      </section>

      <Marquee />

      {/* Filterable grid */}
      <section className="bg-background py-20">
        <div className="max-frame container-edge">
          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`border px-4 py-2 transition-colors ${
                  group === g
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-border text-muted-foreground hover:border-ink hover:text-foreground"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="group flex flex-col gap-5 bg-background p-8 transition-colors hover:bg-bone md:p-10"
              >
                {c.cover ? (
                  <img
                    src={c.cover}
                    alt={`${c.name} collection look book cover`}
                    className="aspect-[3/4] w-full border border-border object-cover"
                    loading="lazy"
                  />
                ) : (
                  <ImagePlaceholder label={`${c.name} cover`} ratio="3 / 4" />
                )}

                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-4xl tracking-tight">{c.name}</h2>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.group}
                  </span>
                </div>

                {/* Indicative finish swatches */}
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
                  <span>
                    {c.formats.length} format{c.formats.length === 1 ? "" : "s"} ·{" "}
                    {c.products.length} product{c.products.length === 1 ? "" : "s"}
                  </span>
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

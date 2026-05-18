import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Marquee } from "@/components/site/Marquee";
import { DatasheetForm } from "@/components/site/DatasheetForm";
import { collections, getCollection, type Collection } from "@/data/collections";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.collection;
    if (!c) return { meta: [{ title: "Collection — CDK" }] };
    return {
      meta: [
        { title: `${c.name} — ${c.effect} porcelain · CDK` },
        {
          name: "description",
          content: `${c.name} by CDK: ${c.tagline} Rectified porcelain, ≤ 0.5% absorption, EN 14411 / ISO 13006.`,
        },
        { property: "og:title", content: `${c.name} — CDK ${c.effect}` },
        { property: "og:description", content: c.tagline },
        { property: "og:image", content: c.cover },
        { name: "twitter:image", content: c.cover },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div>
        <p className="eyebrow">Not found</p>
        <h1 className="mt-4 font-display text-5xl">Collection unavailable.</h1>
        <Link to="/collections" className="mt-8 inline-block underline">
          ← Back to all collections
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div>
        <h1 className="font-display text-3xl">This page didn’t load</h1>
        <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
        <Link to="/collections" className="mt-6 inline-block underline">
          ← Back to all collections
        </Link>
      </div>
    </div>
  ),
  component: CollectionDetail,
});

function CollectionDetail() {
  const { collection: c } = Route.useLoaderData() as { collection: Collection };

  const others = collections.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Hero */}
      <section className="relative isolate min-h-[78vh] w-full overflow-hidden bg-ink text-ink-foreground">
        <img
          src={c.cover}
          alt={`${c.name} ${c.effect}, CDK porcelain`}
          className="absolute inset-0 h-full w-full object-cover opacity-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/90" />

        <div className="relative z-10 max-frame container-edge flex min-h-[78vh] flex-col justify-end pb-16 pt-40">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-ink-foreground/70">
            <Link to="/collections" className="hover:text-ink-foreground">
              Collections
            </Link>
            <span>/</span>
            <span>{c.effect}</span>
          </div>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95]">
            {c.name}
          </h1>
          <p className="mt-6 max-w-2xl font-display text-[clamp(1.25rem,2.4vw,2rem)] italic leading-snug text-ink-foreground/85">
            {c.tagline}
          </p>
        </div>
      </section>

      <Marquee />

      {/* Intro + Applications */}
      <section className="bg-background py-24">
        <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">01 — The Collection</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              {c.intro.split(".")[0]}.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-[15px] leading-relaxed text-foreground/80">{c.intro}</p>
            <div className="mt-10 border-t border-border pt-6">
              <p className="eyebrow">Specified for</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-foreground">
                {c.applications.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-clay" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="bg-surface py-24 text-surface-foreground">
        <div className="max-frame container-edge">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="eyebrow">02 — Finishes</p>
              <h2 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)]">
                Colourways &amp; surface.
              </h2>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
                Swatches are indicative. Final colour, vein, and gloss are confirmed against
                100×100 mm production samples dispatched on request.
              </p>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <div className="grid gap-px bg-border sm:grid-cols-2">
                {c.finishes.map((f) => (
                  <div key={f.code} className="flex items-center gap-6 bg-background p-6">
                    <span
                      aria-hidden
                      className="h-20 w-20 shrink-0 border border-border"
                      style={{ background: f.swatch }}
                    />
                    <div>
                      <p className="font-display text-2xl leading-none">{f.name}</p>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        Ref {f.code}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formats / SKU table */}
      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">03 — Formats &amp; SKUs</p>
              <h2 className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)]">
                Available formats.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {c.formats.map((f) => (
                <span
                  key={f}
                  className="border border-border px-4 py-2 text-[12px] font-medium tabular-nums uppercase tracking-[0.14em] text-foreground"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 overflow-x-auto border-y border-border">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="py-4 pr-6 font-medium">SKU</th>
                  <th className="py-4 pr-6 font-medium">Format (mm)</th>
                  <th className="py-4 pr-6 font-medium">Thickness</th>
                  <th className="py-4 pr-6 font-medium">Finish</th>
                  <th className="py-4 pr-6 font-medium">Pcs / box</th>
                  <th className="py-4 pr-6 font-medium">m² / box</th>
                </tr>
              </thead>
              <tbody className="text-[14px] tabular-nums">
                {c.skus.map((row) => (
                  <tr key={row.sku} className="border-b border-border/60 last:border-0">
                    <td className="py-4 pr-6 font-medium text-foreground">{row.sku}</td>
                    <td className="py-4 pr-6">{row.format}</td>
                    <td className="py-4 pr-6">{row.thickness}</td>
                    <td className="py-4 pr-6">{row.finish}</td>
                    <td className="py-4 pr-6">{row.pcsBox}</td>
                    <td className="py-4 pr-6">{row.m2Box.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
            All references rectified · EN 14411 Annex G / ISO 13006 BIa
          </p>
        </div>
      </section>

      {/* Datasheet capture */}
      <section className="bg-bone py-24 text-bone-foreground">
        <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">04 — Specifier pack</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,3rem)]">
              The full technical pack — on request.
            </h2>
            <ul className="mt-8 space-y-3 text-[14.5px] text-foreground/80">
              <li className="flex gap-3">
                <span className="text-clay">→</span> Full datasheet (PDF)
              </li>
              <li className="flex gap-3">
                <span className="text-clay">→</span> Slip &amp; absorption certificates
              </li>
              <li className="flex gap-3">
                <span className="text-clay">→</span> CAD blocks &amp; BIM (Revit) families
              </li>
              <li className="flex gap-3">
                <span className="text-clay">→</span> 100×100 production swatches
              </li>
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <DatasheetForm collection={c.name} />
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <div className="flex items-end justify-between border-b border-border pb-6">
            <p className="eyebrow">05 — Continue browsing</p>
            <Link
              to="/collections"
              className="text-[12px] uppercase tracking-[0.16em] text-foreground underline-offset-8 hover:underline"
            >
              All collections →
            </Link>
          </div>
          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to="/collections/$slug"
                params={{ slug: o.slug }}
                className="group flex items-end justify-between bg-background p-8 transition-colors hover:bg-bone"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {o.effect}
                  </p>
                  <p className="mt-3 font-display text-3xl">{o.name}</p>
                </div>
                <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

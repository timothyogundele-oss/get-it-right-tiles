import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { CONTACT } from "@/data/collections";

export const Route = createFileRoute("/distributors")({
  head: () => ({
    meta: [
      { title: "Distributors — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "Where to buy CDK porcelain tiles: building materials markets and CDK's network of authorized distributors nationwide. Talk to CDK for the nearest distributor.",
      },
      { property: "og:title", content: "CDK Distributors — Where to Buy" },
      {
        property: "og:description",
        content: "CDK porcelain tiles are available nationwide through authorized distributors.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DistributorsPage,
});

function DistributorsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <section className="relative isolate bg-ink pb-20 pt-40 text-ink-foreground">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Where to buy</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Distributors
            <br />
            <span className="italic text-ink-foreground/80">nationwide.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            CDK porcelain tiles can be bought at building materials markets and through our
            network of authorized distributors located nationwide.
          </p>
        </div>
      </section>

      {/* Locator — honest UI: the interactive map activates once the verified
          distributor list and mapping data source are connected. */}
      <section className="bg-background py-24">
        <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">01 — Find a stockist</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              Near your site.
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              The interactive locator below will list authorized distributors by state with
              directions, once the verified distributor directory is connected. In the
              meantime, contact CDK directly and the team will point you to the nearest
              stockist.
            </p>

            <div className="mt-10 space-y-3">
              {CONTACT.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="flex items-center justify-between border border-border px-5 py-4 text-[14px] transition-colors hover:border-ink"
                >
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium tabular-nums">{p}</span>
                </a>
              ))}
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center justify-between border border-border px-5 py-4 text-[14px] transition-colors hover:border-ink"
              >
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{CONTACT.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <ImagePlaceholder label="distributor map — connect directory & mapping data" ratio="4 / 3" />
            <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              Interactive map pending a verified distributor data source
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 text-surface-foreground">
        <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">02 — Trade terms</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              Stock a brand that doesn’t come back.
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              CDK Integrated Industries manufactures, distributes, and exports premium
              porcelain tiles produced from top-grade raw materials on cutting-edge
              technology. Apply for CDK trade terms — consistent supply and showroom support
              for activated dealers.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:col-start-7">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
            >
              Apply for trade terms <span aria-hidden>→</span>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
            >
              See the range <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

import { Link } from "@tanstack/react-router";
import { CATALOGUE_PDF, TECH_SPEC_PDF } from "@/data/collections";
import { ImageSlot } from "@/components/site/ImageSlot";

/** Homepage band promoting the tile calculator and the official downloads. */
export function CatalogueBand() {
  return (
    <section className="bg-bone py-24 text-bone-foreground">
      <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">07 — Plan &amp; specify</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)]">
            Estimate your order,
            <br />
            <span className="italic text-muted-foreground">then hold the catalogue.</span>
          </h2>
        </div>

        <div className="grid gap-4 md:col-span-6 md:col-start-7">
          <Link
            to="/tiles-calculator"
            className="group flex items-center justify-between border border-border bg-background px-6 py-5 transition-colors hover:bg-bone-foreground/5"
          >
            <span>
              <span className="block font-display text-2xl leading-none">Tile Calculator</span>
              <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Room area + 10% wastage → tiles and cartons
              </span>
            </span>
            <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <a
            href={CATALOGUE_PDF}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between border border-border bg-background px-6 py-5 transition-colors hover:bg-bone-foreground/5"
          >
            <span>
              <span className="block font-display text-2xl leading-none">Tiles Catalogue (PDF)</span>
              <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                All collections · official CDK brochure
              </span>
            </span>
            <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
              ↓
            </span>
          </a>
          <a
            href={TECH_SPEC_PDF}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between border border-border bg-background px-6 py-5 transition-colors hover:bg-bone-foreground/5"
          >
            <span>
              <span className="block font-display text-2xl leading-none">Technical Specification (PDF)</span>
              <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                ISO 13006:2018 test data
              </span>
            </span>
            <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
              ↓
            </span>
          </a>
        </div>
        <ImageSlot slot="home.catalogue-band" className="md:col-span-6 md:col-start-7" />
      </div>
    </section>
  );
}

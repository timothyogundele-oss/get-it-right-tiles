import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { SectionContents } from "@/components/site/compendium/SectionContents";
import { DataTable } from "@/components/site/compendium/DataTable";
import { Callout } from "@/components/site/compendium/Callout";
import { PACKAGING_ROWS, COMPENDIUM_NAV, COMPENDIUM_PAGE_COPY, SOURCE_LINE } from "@/data/compendium";
import { compendiumImages } from "@/lib/assets";

const page = COMPENDIUM_NAV[1];
const copy = COMPENDIUM_PAGE_COPY.packaging;
const uniqueSizes = [...new Set(PACKAGING_ROWS.map((row) => row.size))];
const configurationsBySize = uniqueSizes.map((size) => ({
  size,
  configurations: PACKAGING_ROWS.filter((row) => row.size === size),
}));
const boxes = PACKAGING_ROWS.map((row) => row.boxesPerPallet);
const palletRange = `${Math.min(...boxes)}–${Math.max(...boxes)}`;
const fmt = (value: number) => Number.isInteger(value) ? String(value) : String(value);

export const Route = createFileRoute("/compendium/packaging")({
  head: () => ({ meta: [
    { title: "Packaging & Logistics — CDK Compendium" },
    { name: "description", content: "Carton and pallet specifications for CDK porcelain tile formats." },
    { property: "og:title", content: "Packaging & Logistics — CDK Compendium" },
    { property: "og:description", content: "Packaging configurations by tile size and thickness." },
    { property: "og:type", content: "article" },
  ] }),
  component: Packaging,
});

function TileDiagram({ size }: { size: string }) {
  const [w, h] = size.split("x").map(Number);
  const scale = Math.min(180 / w, 90 / h);
  const rw = w * scale;
  const rh = h * scale;
  return <svg viewBox="0 0 200 120" role="img" aria-label={`${w} by ${h} millimetre tile outline`} className="h-28 w-full text-foreground"><rect x={(200 - rw) / 2} y={(92 - rh) / 2} width={rw} height={rh} fill="none" stroke="currentColor" strokeWidth="1.5" /><text x="100" y="110" textAnchor="middle" fontSize="10" fill="currentColor">{w} × {h} mm</text></svg>;
}

function Packaging() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <CompendiumHero variant="split" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} image={compendiumImages.packaging} breadcrumb={copy.title} />
    <div className="max-frame container-edge grid grid-cols-3 gap-px bg-border py-8 text-center md:py-10"><div className="bg-background py-4"><p className="font-display text-4xl">{uniqueSizes.length}</p><p className="eyebrow mt-2">Distinct sizes</p></div><div className="bg-background py-4"><p className="font-display text-4xl">{PACKAGING_ROWS.length}</p><p className="eyebrow mt-2">Packing configurations</p></div><div className="bg-background py-4"><p className="font-display text-4xl">{palletRange}</p><p className="eyebrow mt-2">Boxes per pallet</p></div></div>
    <div className="max-frame container-edge grid gap-10 py-12 md:grid-cols-[210px_minmax(0,1fr)] md:gap-14 md:py-20">
      <SectionContents sections={page.sections} />
      <div className="min-w-0 space-y-20">
        <section id="specifications" className="scroll-mt-28"><p className="eyebrow">Carton configuration</p><h2 className="mt-3 font-display text-4xl">Packaging specifications</h2><div className="mt-8 grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">{configurationsBySize.map(({ size, configurations }) => <article key={size} className="bg-background p-5"><TileDiagram size={size} /><p className="mt-3 font-display text-2xl">{size.replace("x", " × ")} mm</p><div className="mt-4 space-y-5">{configurations.map((row) => <div key={`${row.size}-${row.thicknessMm}`} className="border-t border-border pt-4"><p className="eyebrow">{row.thicknessMm} mm thickness</p><dl className="mt-3 grid grid-cols-2 gap-y-2 text-sm"><dt className="text-muted-foreground">Pieces / box</dt><dd>{row.pcsPerBox}</dd><dt className="text-muted-foreground">m² / box</dt><dd>{fmt(row.m2PerBox)}</dd><dt className="text-muted-foreground">kg / piece</dt><dd>{fmt(row.kgPerPiece)}</dd><dt className="text-muted-foreground">kg / box</dt><dd>{fmt(row.kgPerBox)}</dd></dl></div>)}</div></article>)}</div><DataTable caption="Full packaging table" source={SOURCE_LINE} columns={[{ key: "size", label: "Size (mm)" }, { key: "thicknessMm", label: "Thickness (mm)" }, { key: "pcsPerBox", label: "Pieces / box" }, { key: "m2PerBox", label: "m² / box" }, { key: "kgPerPiece", label: "kg / piece" }, { key: "kgPerBox", label: "kg / box" }]} rows={PACKAGING_ROWS.map((row) => ({ ...row, size: row.size.replace("x", " × ") }))} /></section>
        <section id="pallets" className="scroll-mt-28"><p className="eyebrow">Pallet data</p><h2 className="mt-3 mb-6 font-display text-4xl">Pallet quantities</h2><DataTable caption="Pallet data by size and thickness" source={SOURCE_LINE} columns={[{ key: "size", label: "Size (mm)" }, { key: "thicknessMm", label: "Thickness (mm)" }, { key: "boxesPerPallet", label: "Boxes / pallet" }, { key: "m2PerPallet", label: "m² / pallet" }, { key: "kgPerPallet", label: "kg / pallet" }]} rows={PACKAGING_ROWS.map((row) => ({ size: row.size.replace("x", " × "), thicknessMm: row.thicknessMm, boxesPerPallet: row.boxesPerPallet, m2PerPallet: row.m2PerPallet, kgPerPallet: row.kgPerPallet }))} /></section>
        <Callout title="Tile calculator"><p>Use the tile calculator to estimate material quantities for your project.</p><a href="/tiles-calculator" className="mt-3 inline-block border-b border-foreground pb-1">Open tile calculator →</a></Callout>
        <p className="text-sm leading-relaxed text-muted-foreground">The 400 × 800 mm format is packed differently at 8 mm and 10 mm thickness.</p>
      </div>
    </div>
    <Footer />
  </main>;
}

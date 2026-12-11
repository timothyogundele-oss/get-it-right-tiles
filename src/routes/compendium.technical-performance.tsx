import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { SectionContents } from "@/components/site/compendium/SectionContents";
import { DataTable } from "@/components/site/compendium/DataTable";
import { PrintButton } from "@/components/site/compendium/PrintButton";
import { CHEMICAL, COMPENDIUM_NAV, COMPENDIUM_PAGE_COPY, SCRATCH, SLIP_GLOSS, SOURCE_LINE, STANDARD_NOTES } from "@/data/compendium";
import { compendiumImages } from "@/lib/assets";

const page = COMPENDIUM_NAV[0];
const copy = COMPENDIUM_PAGE_COPY.technicalPerformance;
export const Route = createFileRoute("/compendium/technical-performance")({
  head: () => ({ meta: [
    { title: "Technical Performance — CDK Compendium" },
    { name: "description", content: "Published scratch, chemical, slip and gloss data for CDK porcelain tiles." },
    { property: "og:title", content: "Technical Performance — CDK Compendium" },
    { property: "og:description", content: "Published technical test information for CDK porcelain tiles." },
    { property: "og:type", content: "article" },
  ] }),
  component: TechnicalPerformance,
});

function TechnicalPerformance() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <CompendiumHero variant="overlay" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} image={compendiumImages.technical} breadcrumb={copy.title} />
    <div className="max-frame container-edge py-10"><PrintButton /></div>
    <div className="max-frame container-edge grid gap-10 pb-24 md:grid-cols-[210px_minmax(0,1fr)] md:gap-14">
      <SectionContents sections={page.sections} />
      <div className="min-w-0 space-y-20">
        <section id="scratch-resistance" className="scroll-mt-28"><p className="eyebrow">{SCRATCH.testMethod}</p><h2 className="mt-3 font-display text-4xl">Scratch resistance</h2><p className="mt-3 text-sm text-muted-foreground">{SCRATCH.isoSpec}</p><div className="mt-8 grid grid-cols-2 gap-px bg-border sm:grid-cols-5">{SCRATCH.rows.map((row) => <div key={row.finish} className="bg-background px-4 py-6"><p className="font-display text-5xl tabular-nums">{row.value.toFixed(1)}</p><p className="mt-3 text-xs leading-snug text-muted-foreground">{row.finish}</p></div>)}</div><p className="mt-3 text-xs text-muted-foreground">{SOURCE_LINE}</p></section>
        <section id="chemical-resistance" className="scroll-mt-28"><DataTable caption="Chemical resistance" source={SOURCE_LINE} columns={[{ key: "test", label: "Test" }, { key: "method", label: "Method" }, { key: "iso", label: "ISO requirement" }, { key: "cdk", label: "CDK result" }]} rows={CHEMICAL.rows} /></section>
        <section id="slip-resistance" className="scroll-mt-28"><p className="eyebrow">Slip: {SLIP_GLOSS.slipMethod} · Gloss: {SLIP_GLOSS.glossMethod}</p><h2 className="mt-3 mb-6 font-display text-4xl">Slip resistance &amp; gloss</h2><div className="mb-3 hidden border-b border-foreground/40 pb-2 text-xs uppercase tracking-wide text-muted-foreground sm:grid sm:grid-cols-[minmax(130px,1fr)_90px_90px_minmax(120px,1fr)]"><span>Finish</span><span>Slip rating</span><span>Gloss</span><span>Visual gloss scale</span></div><div className="space-y-3">{SLIP_GLOSS.rows.map((row) => <div key={row.finish} className="grid gap-2 border-b border-border pb-3 sm:grid-cols-[minmax(130px,1fr)_90px_90px_minmax(120px,1fr)] sm:items-center"><span className="text-sm">{row.finish}</span><span className="text-sm tabular-nums sm:before:content-none before:mr-2 before:text-xs before:text-muted-foreground before:content-['Slip:']">{row.slip}</span><span className="text-sm tabular-nums sm:before:content-none before:mr-2 before:text-xs before:text-muted-foreground before:content-['Gloss:']">{row.gloss}</span><div className="h-2 bg-muted"><div className="h-full bg-ink" style={{ width: `${(row.glossValue / 105) * 100}%` }} /></div></div>)}</div><p className="mt-3 text-xs text-muted-foreground">{SOURCE_LINE}</p><p className="mt-2 text-xs text-muted-foreground">Gloss range shown on a visual scale from 0 to 105.</p></section>
        <section id="standards-notes" className="scroll-mt-28"><p className="eyebrow">Standards &amp; Notes</p><ol className="mt-5 space-y-5 border-t border-border">{STANDARD_NOTES.map((note, index) => <li key={note} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-5"><span className="font-display text-3xl">{String(index + 1).padStart(2, "0")}</span><p className="text-sm leading-relaxed">{note}</p></li>)}</ol><p className="mt-3 text-xs text-muted-foreground">{SOURCE_LINE}</p></section>
      </div>
    </div>
    <Footer />
  </main>;
}

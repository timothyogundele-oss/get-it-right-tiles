import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { SectionContents } from "@/components/site/compendium/SectionContents";
import { COMPENDIUM_NAV, COMPENDIUM_PAGE_COPY, CARE, CARE_CLEANING_GUIDANCE } from "@/data/compendium";
import { compendiumImages } from "@/lib/assets";

const page = COMPENDIUM_NAV[3];
const copy = COMPENDIUM_PAGE_COPY.care;

export const Route = createFileRoute("/compendium/care")({
  head: () => ({ meta: [
    { title: "Care & Maintenance — CDK Compendium" },
    { name: "description", content: "Routine care, spill response and cleaning guidance for CDK porcelain tiles." },
    { property: "og:title", content: "Care & Maintenance — CDK Compendium" },
    { property: "og:description", content: "Simple care guidance for CDK porcelain tile surfaces." },
    { property: "og:type", content: "article" },
  ] }),
  component: CareMaintenance,
});

function CareIcon({ kind }: { kind: "broom" | "mat" | "droplet" }) {
  const paths = {
    broom: <><path d="m15 3 6 6" /><path d="m17 5-7 7" /><path d="m10 12-6 6 2 2 6-6" /><path d="m3 21 5-5" /></>,
    mat: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M7 8v8M11 8v8M15 8v8M19 8v8" /></>,
    droplet: <><path d="M12 3c-2.8 4-6 7.2-6 11a6 6 0 0 0 12 0c0-3.8-3.2-7-6-11Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">{paths[kind]}</svg>;
}

function CareCard({ icon, title, text }: { icon: "broom" | "mat" | "droplet"; title: string; text: string }) {
  return <article className="border border-border p-6 md:p-7"><CareIcon kind={icon} /><h3 className="mt-5 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></article>;
}

const careBands = [compendiumImages.careDetail, compendiumImages.careKitchen, compendiumImages.careInterior];

function CareMaintenance() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <CompendiumHero variant="caption" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} image={compendiumImages.care} caption={copy.caption} breadcrumb={copy.title} />
    <div className="max-frame container-edge py-10"><SectionContents sections={page.sections} /></div>
    <div className="max-frame container-edge space-y-20 pb-24">
      <section id="everyday-care" className="scroll-mt-28 compendium-fade"><p className="eyebrow">Routine</p><h2 className="mt-3 font-display text-4xl">Everyday care</h2><div className="mt-7 grid gap-px bg-border md:grid-cols-2">{CARE.everyday.map((text, index) => <CareCard key={text} icon={index === 0 ? "broom" : "mat"} title={index === 0 ? "Sweep regularly" : "Use an entry mat"} text={text} />)}</div></section>
      <div className="space-y-4" aria-label="Porcelain tile interior examples">{careBands.map((asset, index) => <figure key={asset.src} className={`compendium-fade ${index === 1 ? "md:ml-auto" : ""} md:w-[82%]`}><img src={asset.src} alt={asset.alt} width={1600} height={900} loading="lazy" className="h-56 w-full object-cover md:h-80" /></figure>)}</div>
      <section id="stains" className="scroll-mt-28 compendium-fade"><p className="eyebrow">Spills</p><h2 className="mt-3 font-display text-4xl">Stains &amp; spills</h2><div className="mt-7 grid gap-px bg-border md:grid-cols-2">{CARE.stains.map((text, index) => <CareCard key={text} icon="droplet" title={index === 0 ? "Wipe promptly" : "Mind the grout"} text={text} />)}</div></section>
      <section id="cleaning" className="scroll-mt-28 compendium-fade"><p className="eyebrow">Cleaning solutions</p><h2 className="mt-3 font-display text-4xl">Do &amp; avoid</h2><div className="mt-7 grid gap-px bg-border md:grid-cols-2"><article className="bg-bone p-6 md:p-8"><h3 className="font-display text-3xl">Do</h3><ul className="mt-5 space-y-3 text-sm leading-relaxed">{CARE_CLEANING_GUIDANCE.do.map((item) => <li key={item} className="border-b border-border pb-3">{item}</li>)}</ul></article><article className="bg-muted/50 p-6 md:p-8"><h3 className="font-display text-3xl">Avoid</h3><ul className="mt-5 space-y-3 text-sm leading-relaxed">{CARE_CLEANING_GUIDANCE.avoid.map((item) => <li key={item} className="border-b border-border pb-3">{item}</li>)}</ul></article></div></section>
    </div>
    <Footer />
  </main>;
}

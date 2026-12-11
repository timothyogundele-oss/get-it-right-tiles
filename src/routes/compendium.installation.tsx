import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { SectionContents } from "@/components/site/compendium/SectionContents";
import { Callout } from "@/components/site/compendium/Callout";
import { COMPENDIUM_NAV, COMPENDIUM_PAGE_COPY, LAYING } from "@/data/compendium";
import { compendiumImages } from "@/lib/assets";

const page = COMPENDIUM_NAV[2];
const copy = COMPENDIUM_PAGE_COPY.installation;

export const Route = createFileRoute("/compendium/installation")({
  head: () => ({ meta: [
    { title: "Installation Guide — CDK Compendium" },
    { name: "description", content: "Preparation, substrate, adhesive, grout-joint and laying guidance for CDK porcelain tiles." },
    { property: "og:title", content: "Installation Guide — CDK Compendium" },
    { property: "og:description", content: "Read CDK catalogue guidance before laying porcelain tiles." },
    { property: "og:type", content: "article" },
  ] }),
  component: InstallationGuide,
});

function InstallationGuide() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <CompendiumHero variant="centered" editorial eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} image={compendiumImages.installationDetail} breadcrumb={copy.title} />
    <div className="max-frame container-edge grid gap-10 py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-14 md:py-16">
      <SectionContents sections={page.sections} />
      <div className="min-w-0 space-y-20">
        <section id="before-you-lay" className="scroll-mt-28 compendium-fade">
          <p className="eyebrow">Preparation</p><h2 className="mt-3 font-display text-4xl">Before you lay</h2>
          <div className="mt-7 grid gap-8 lg:grid-cols-2">
            <blockquote className="border-y border-foreground/35 py-6 font-display text-2xl leading-snug">“{LAYING.beforeYouLay[0]}”</blockquote>
            <Callout title="Sample laying"><p>{LAYING.beforeYouLay[1]}</p></Callout>
          </div>
        </section>

        <section aria-label="Substrate and grout guidance" className="scroll-mt-28 compendium-fade">
          <div className="grid items-stretch gap-5 lg:grid-cols-[1fr_0.9fr_1fr]">
            <article id="substrate" className="scroll-mt-28 border border-border p-6 md:p-8"><p className="eyebrow">01 · Substrate &amp; adhesives</p><h2 className="mt-3 font-display text-3xl">Prepare the base</h2><p className="mt-5 text-sm leading-relaxed text-muted-foreground">{LAYING.substrate}</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{LAYING.adhesives}</p></article>
            <figure className="flex items-center"><img src={compendiumImages.installationTile.src} alt={compendiumImages.installationTile.alt} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover" /></figure>
            <article id="grout-joints" className="scroll-mt-28 border border-border p-6 md:p-8"><p className="eyebrow">02 · Grout joints</p><h2 className="mt-3 font-display text-3xl">Plan the joint</h2><div className="mt-5 space-y-4">{LAYING.groutJoints.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">{paragraph}</p>)}</div></article>
          </div>
        </section>

        <section id="laying-steps" className="scroll-mt-28 compendium-fade"><p className="eyebrow">Sequence</p><h2 className="mt-3 font-display text-4xl">Laying steps</h2><ol className="mt-8 border-l border-border">{LAYING.steps.map((step, index) => <li key={step} className="relative grid grid-cols-[4rem_1fr] gap-4 border-b border-border py-6 pl-5"><span className="absolute -left-[5px] top-10 h-2 w-2 rounded-full bg-clay" aria-hidden="true" /><span className="font-display text-5xl leading-none text-muted-foreground">{String(index + 1).padStart(2, "0")}</span><p className="self-center text-sm leading-relaxed">{step}</p></li>)}</ol></section>

        <section id="claims" className="scroll-mt-28 compendium-fade"><div className="border border-border bg-muted/40 p-6 md:p-9"><p className="eyebrow">Please read</p><h2 className="mt-2 font-display text-3xl">Responsibility &amp; claims</h2><ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-relaxed text-muted-foreground">{LAYING.claims.map((statement) => <li key={statement}>{statement}</li>)}</ol></div></section>
      </div>
    </div>
    <Footer />
  </main>;
}

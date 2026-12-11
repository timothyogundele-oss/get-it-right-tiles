import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { SectionContents } from "@/components/site/compendium/SectionContents";
import { COMPENDIUM_NAV, COMPENDIUM_PAGE_COPY, COLOUR_GUIDANCE, IMAGE_NOTICE_WEB, STANDARD_NOTES } from "@/data/compendium";
import { collections } from "@/data/collections";

const page = COMPENDIUM_NAV[4];
const copy = COMPENDIUM_PAGE_COPY.colourAndSamples;
const collectionSwatches = collections.map((collection) => ({
  src: collection.cover ?? `/images/covers/${collection.slug}.webp`,
  alt: `${collection.name} collection cover`,
  href: `/collections/${collection.slug}`,
}));

export const Route = createFileRoute("/compendium/colour-and-samples")({
  head: () => ({ meta: [
    { title: "Colour & Samples — CDK Compendium" },
    { name: "description", content: "Understand tile image representation and batch variation, and explore physical CDK samples." },
    { property: "og:title", content: "Colour & Samples — CDK Compendium" },
    { property: "og:description", content: "View CDK collection covers and learn why physical samples matter." },
    { property: "og:type", content: "article" },
  ] }),
  component: ColourAndSamples,
});

function ColourAndSamples() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <div id="swatches"><CompendiumHero variant="swatches" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} images={collectionSwatches} breadcrumb={copy.title} /></div>
    <div className="max-frame container-edge grid gap-10 py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-14 md:py-16">
      <SectionContents sections={page.sections} />
      <div className="min-w-0 space-y-20">
        <section id="image-representation" className="scroll-mt-28 compendium-fade"><div className="mx-auto max-w-3xl border-y border-foreground/35 py-12 text-center md:py-20"><p className="eyebrow">Image representation</p><h2 className="mt-4 font-display text-4xl">A note on colour</h2><p className="mt-6 text-lg leading-relaxed">{IMAGE_NOTICE_WEB}</p></div></section>
        <section id="shade-variation" className="scroll-mt-28 compendium-fade"><p className="eyebrow">Before choosing</p><h2 className="mt-3 font-display text-4xl">Shade variation</h2><div className="mt-7 grid gap-px bg-border md:grid-cols-2"><div className="bg-background p-6 md:p-8"><p className="text-sm leading-relaxed text-muted-foreground">{STANDARD_NOTES[1]}</p></div><div className="bg-bone p-6 md:p-8"><p className="text-sm leading-relaxed">{COLOUR_GUIDANCE.batchCheck}</p><a href="/compendium/installation#before-you-lay" className="mt-5 inline-block border-b border-foreground pb-1 text-sm">Read before you lay →</a></div></div></section>
        <section id="samples" className="scroll-mt-28 compendium-fade"><div className="bg-ink p-7 text-ink-foreground md:p-10"><p className="eyebrow !text-ink-foreground/60">Viewing samples</p><h2 className="mt-3 font-display text-4xl">See the surface in person.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-foreground/75">{COLOUR_GUIDANCE.sampleCallout}</p><div className="mt-6 flex flex-wrap gap-3"><a href="/showrooms" className="border border-ink-foreground/50 px-5 py-3 text-xs uppercase tracking-[0.14em]">View samples in a showroom</a><a href="/contact-us" className="bg-ink-foreground px-5 py-3 text-xs uppercase tracking-[0.14em] text-ink">Request a sample</a></div></div></section>
      </div>
    </div>
    <Footer />
  </main>;
}

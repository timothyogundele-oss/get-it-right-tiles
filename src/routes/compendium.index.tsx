import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CompendiumHero } from "@/components/site/compendium/CompendiumHero";
import { COMPENDIUM_LABEL, COMPENDIUM_NAV } from "@/data/compendium";
import { compendiumImages } from "@/lib/assets";

export const Route = createFileRoute("/compendium/")({
  head: () => ({ meta: [
    { title: "Compendium — CDK Integrated Industries" },
    { name: "description", content: "A practical guide to CDK porcelain tile performance, packaging, installation, care and colour." },
    { property: "og:title", content: "Compendium — CDK Integrated Industries" },
    { property: "og:description", content: "Technical information and practical guidance for CDK porcelain tiles." },
    { property: "og:type", content: "website" },
  ] }),
  component: CompendiumIndex,
});

const cardImages = [compendiumImages.technical, compendiumImages.packaging, compendiumImages.installation, compendiumImages.care, compendiumImages.colour];

function CompendiumIndex() {
  return <main className="compendium-page bg-background text-foreground">
    <Nav />
    <CompendiumHero variant="centered" eyebrow={COMPENDIUM_LABEL} title="A guide to choosing and living with porcelain." intro="Explore technical performance, packaging details and practical guidance for working with CDK porcelain tiles." breadcrumb="Overview" />
    <section className="max-frame container-edge py-16 md:py-24">
      <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
        {COMPENDIUM_NAV.map((page, index) => <article key={page.slug} className="flex flex-col bg-background p-6 md:p-8">
          <img src={cardImages[index].src} alt={cardImages[index].alt} width={800} height={560} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <p className="eyebrow mt-6">{String(index + 1).padStart(2, "0")}</p>
          <h2 className="mt-2 font-display text-3xl">{page.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{page.summary}</p>
          <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">{page.sections.map((section) => <li key={section.id}><a className="text-muted-foreground hover:text-foreground" href={`/compendium/${page.slug}#${section.id}`}>{section.label} ↗</a></li>)}</ul>
          <a className="mt-6 inline-flex w-fit border-b border-foreground pb-1 text-sm font-medium" href={`/compendium/${page.slug}`}>Read more <span aria-hidden className="ml-2">→</span></a>
        </article>)}
      </div>
    </section>
    <section className="bg-bone py-16"><div className="max-frame container-edge flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="eyebrow">Explore the range</p><h2 className="mt-3 font-display text-4xl">Find the surface for your space.</h2></div><a href="/collections" className="border border-foreground px-5 py-3 text-xs uppercase tracking-[0.15em]">Browse collections →</a></div></section>
    <Footer />
  </main>;
}

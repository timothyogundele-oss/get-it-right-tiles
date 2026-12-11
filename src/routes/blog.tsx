import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CONTACT } from "@/data/collections";
import { ImageSlot } from "@/components/site/ImageSlot";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "The CDK journal: technical guidance, project notes and news from Nigeria's porcelain tile manufacturer. First stories in preparation.",
      },
      { property: "og:title", content: "The CDK Journal" },
      {
        property: "og:description",
        content: "Technical guidance, project notes and news from CDK Integrated Industries.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BlogPage,
});

// Honest index: topics are real CDK subjects drawn from verified site content,
// but no article is published yet — nothing here is a fabricated story.
const plannedTopics = [
  {
    eyebrow: "Technical",
    imageSlot: "blog.technical",
    title: "Why 0.5% water absorption decides whether a tile survives",
    body: "The single specification that separates porcelain from ordinary ceramic — and what EN 14411 / ISO 13006 testing actually proves.",
  },
  {
    eyebrow: "Projects",
    imageSlot: "blog.projects",
    title: "Case study: hotel-scale tiling, from spec to handover",
    body: "A walkthrough of a large Nigerian hospitality installation using CDK porcelain — pending project photography.",
  },
  {
    eyebrow: "Trade",
    imageSlot: "blog.trade",
    title: "What “not biscuits like others” means in practice",
    body: "Full-body porcelain versus glazed biscuit tiles, explained for distributors and their customers.",
  },
  {
    eyebrow: "Guides",
    imageSlot: "blog.guides",
    title: "How much tile do you actually need?",
    body: "Room measurement, wastage allowances and format choice — the method behind our tiles calculator.",
  },
];

function BlogPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <PageHero page="blog">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Journal</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Notes from
            <br />
            <span className="italic text-ink-foreground/80">the factory floor.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            The CDK journal — technical guidance, project notes and trade news from our Sagamu
            plant. The first stories are in preparation; nothing is published until it is
            verified.
          </p>
        </div>
      </PageHero>

      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {plannedTopics.map((t) => (
              <article key={t.title} className="bg-background p-10">
                <ImageSlot slot={t.imageSlot} className="-mx-10 -mt-10 mb-8 border-0" />
                <p className="eyebrow">{t.eyebrow}</p>
                <h2 className="mt-4 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-snug">
                  {t.title}
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{t.body}</p>
                <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  In preparation
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-10 border-t border-border pt-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow">Have a question while you wait?</p>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.4rem)]">
                Ask us directly.
              </h2>
            </div>
            <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:col-start-7">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
              >
                Request a quote <span aria-hidden>→</span>
              </Link>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-3 border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
              >
                Email {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

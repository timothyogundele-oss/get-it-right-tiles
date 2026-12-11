import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CONTACT } from "@/data/collections";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "Frequently asked questions about CDK porcelain tiles: where to buy, custom designs, carton quantities, pricing, and porcelain vs ceramic.",
      },
      { property: "og:title", content: "CDK — Frequently Asked Questions" },
      {
        property: "og:description",
        content: "Answers on buying, cartons, pricing, and porcelain performance.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "Where can I buy CDK tiles?",
    a: "CDK porcelain tiles can be bought at building materials markets and through our network of authorized distributors located nationwide.",
  },
  {
    q: "Does CDK produce custom tiles for projects?",
    a: "Yes — CDK offers custom tile design services and has produced bespoke porcelain tiles for hotels, religious, and corporate institutions in Nigeria. Email sales@cdkindustries.com to bring your vision to life.",
  },
  {
    q: "How many tiles are in a carton?",
    a: "The number of tiles in a carton depends on the size and type. For CDK’s 60×60 tiles, a carton typically includes 4 tiles. For specific quantities and products available in Nigeria, please contact our customer support.",
  },
  {
    q: "How much are CDK tiles?",
    a: "The cost of CDK porcelain tiles depends on factors such as the tile series, size, design, and quantity. To get accurate pricing tailored to your needs, request a free quote from the CDK team — sales@cdkindustries.com.",
  },
  {
    q: "What is the difference between porcelain and ceramic tiles?",
    a: "Porcelain tiles are denser, less porous, and more durable than ceramic tiles, making them better for heavy traffic and outdoor use, while ceramic tiles are lighter and easier to cut.",
  },
  {
    q: "Are porcelain tiles vitrified?",
    a: "Yes, porcelain tiles are vitrified because they are fired at very high temperatures, making them dense, non-porous, and highly durable.",
  },
];

function FaqPage() {
  const [open, setOpen] = useState(0);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <PageHero page="faq">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Answers</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Frequently asked
            <br />
            <span className="italic text-ink-foreground/80">questions.</span>
          </h1>
        </div>
      </PageHero>

      <section className="bg-background py-24">
        <div className="max-frame container-edge max-w-4xl">
          <div className="border-y border-border">
            {faqs.map((f, i) => (
              <div key={f.q} className="border-b border-border last:border-0">
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="text-[12px] tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl leading-tight">{f.q}</span>
                  </span>
                  <span aria-hidden className="shrink-0 text-xl text-muted-foreground">
                    {open === i ? "−" : "+"}
                  </span>
                </button>
                {open === i && (
                  <p className="pb-6 pl-[4.5rem] pr-12 text-[14.5px] leading-relaxed text-foreground/80">
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <p className="text-[14px] text-muted-foreground">Question not answered?</p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
            >
              Contact CDK <span aria-hidden>→</span>
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-[13px] underline underline-offset-4"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

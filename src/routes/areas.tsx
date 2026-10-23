import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/areas")({
  head: () => ({
    meta: [
      { title: "Areas & Finishes — CDK Porcelain Tiles" },
      {
        name: "description",
        content:
          "Where CDK porcelain tiles perform: residential, commercial and high-traffic areas — and the matt, gloss, rustic and polished finishes that get you there.",
      },
      { property: "og:title", content: "Areas & Finishes — CDK" },
      {
        property: "og:description",
        content: "Residential, commercial and high-traffic tiling with CDK porcelain.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AreasPage,
});

const areas = [
  {
    n: "I",
    title: "Residential",
    body: "CDK Porcelain Tiles elevate residential spaces, offering warmth, comfort, elegance, and functionality. Diverse sizes and finishes enable customizable, stylish rooms, catering to personal preferences.",
  },
  {
    n: "II",
    title: "Commercial",
    body: "In commercial settings like offices, receptions, lounges, and showrooms, CDK Porcelain Tiles introduce professionalism and sophistication. They withstand high foot traffic while reflecting your business's values.",
  },
  {
    n: "III",
    title: "High-Traffic Areas",
    body: "In high-traffic spaces, like hotels, malls, hospitals, and schools, CDK Porcelain Tiles shine with durability, contemporary designs, and international standards, maintaining functional, easy-to-maintain environments.",
  },
];

const finishes = [
  {
    name: "Polished",
    body: "The tranquility of a mirror-smooth surface for bedrooms and formal living spaces.",
  },
  {
    name: "Gloss",
    body: "Sleek sophistication that lifts light through living rooms and retail interiors.",
  },
  {
    name: "Matt",
    body: "Quiet, low-glare performance for offices, kitchens and large continuous floors.",
  },
  {
    name: "Rustic",
    body: "Textured charm and extra grip — the character finish for patios and pool surrounds.",
  },
];

function AreasPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <section className="relative isolate bg-ink pb-20 pt-40 text-ink-foreground">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">What we are</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Areas &amp;
            <br />
            <span className="italic text-ink-foreground/80">finishes.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            CDK Porcelain Tiles provide a versatile tiling solution for residential and
            commercial spaces. With contemporary designs and various sizes in matt, gloss,
            rustic, and polished finishes, they cater to diverse design preferences and
            functional needs.
          </p>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <p className="eyebrow">01 — Areas</p>
          <div className="mt-10 grid gap-px bg-border md:grid-cols-3">
            {areas.map((a) => (
              <article key={a.title} className="bg-background p-8 md:p-10">
                <span className="font-display text-3xl italic opacity-80">{a.n}</span>
                <h2 className="mt-6 font-display text-[1.75rem] leading-[1.1]">{a.title}</h2>
                <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 text-surface-foreground">
        <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">02 — Finish</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              A finish for every room.
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              Explore refined aesthetics and safety through CDK’s tile finishes. Each finish
              is a testament to our dedication to craftsmanship and innovation — from the
              tranquility of polish in the bedroom to the rustic charm of matt around the
              swimming pool.
            </p>
          </div>
          <div className="grid gap-px bg-border md:col-span-7 md:col-start-6 sm:grid-cols-2">
            {finishes.map((f) => (
              <div key={f.name} className="bg-background p-8">
                <h3 className="font-display text-2xl">{f.name}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <p className="text-[15px] leading-relaxed text-foreground/80 max-w-2xl">
            Not sure which finish fits your area? Browse the collections or talk to the CDK
            team — samples confirm colour, vein and gloss against the production run.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
            >
              Browse collections <span aria-hidden>→</span>
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-3 border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
            >
              Talk to CDK <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ImageSlot } from "@/components/site/ImageSlot";
import { ShowroomGallery } from "@/components/site/ShowroomGallery";
import { factoryImages } from "@/lib/assets";

export const Route = createFileRoute("/company")({
  head: () => ({
    meta: [
      { title: "About Us — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "CDK Integrated Industries manufactures premium porcelain tiles in Sagamu, Ogun State — 600×1200 to 300×300, in matt, gloss, rustic and polished finishes. Mission and vision.",
      },
      { property: "og:title", content: "About CDK Integrated Industries" },
      {
        property: "og:description",
        content: "A world-class Nigerian manufacturer of premium porcelain tiles.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <PageHero page="company">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Company</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            About Us.
            <br />
            <span className="italic text-ink-foreground/80">Best in the art of tiles.</span>
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            CDK Porcelain Tiles provide a versatile tiling solution for residential and
            commercial spaces — with contemporary designs and various sizes (600×1200,
            600×600, 400×400, 300×600, 300×300) in matt, gloss, rustic, and polished
            finishes.
          </p>
        </div>
      </PageHero>

      <section className="bg-background py-24">
        <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">01 — Where CDK tiles belong</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              One body. Many rooms.
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-relaxed text-foreground/80 md:col-span-6 md:col-start-7">
            <p>
              In residential settings, these tiles enhance the living room, bedroom,
              bathroom, and kitchen — offering both aesthetics and comfort. In commercial
              spaces like offices, reception areas, lounges, and showrooms, they create a
              professional and lasting impression.
            </p>
            <p>
              Furthermore, CDK Porcelain Tiles are ideal for high-traffic areas — hotels,
              malls, hospitals, and schools — thanks to their durability and contemporary
              designs. They surpass international standards, ensuring longevity and easy
              maintenance, making them a dependable choice for any space.
            </p>
          </div>
        <ImageSlot
          slot="company.applications"
          ratio="16 / 3"
          objectPosition="center bottom"
          className="mt-8 md:col-span-12"
        />
        </div>
        <div className="max-frame container-edge mt-20 grid gap-5 sm:gap-6 md:grid-cols-3">
          {[
            { slot: "company.facility.factory" as const, title: "Factory — Sagamu plant" },
            { slot: "company.facility.production-line" as const, title: "Production line" },
            { slot: "company.facility.showroom" as const, title: "CDK Abuja Showroom" },
          ].map(({ slot, title }) => (
            <figure
              key={slot}
              className="group overflow-hidden border border-border bg-background transition duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="overflow-hidden">
                <ImageSlot
                  slot={slot}
                  className="transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>
              <figcaption className="border-t border-border px-5 py-4">
                <p className="text-sm font-medium tracking-[0.02em]">{title}</p>
                <p className="mt-1 text-xs text-muted-foreground">CDK Integrated Industries</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="max-frame container-edge mt-8">
          <ShowroomGallery
            showroomName="CDK factory"
            buttonLabel="View the factory"
            showCover={false}
            images={[factoryImages.a, factoryImages.b, factoryImages.c, factoryImages.d].map((image, index) => ({
              key: `factory.photo.${index + 1}`,
              ordinal: index + 1,
              src: image.src,
              thumb: image.thumb,
              alt: image.alt,
              caption: image.caption,
              enabled: true,
              isPlaceholder: false,
              width: image.width,
              height: image.height,
              position: image.position,
            }))}
          />
        </div>
      </section>

      <section className="bg-surface py-24 text-surface-foreground">
        <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">02 — Mission &amp; Vision</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              What we are here to do.
            </h2>
          </div>
          <div className="grid gap-px bg-border md:col-span-7 md:col-start-6">
            <div className="bg-background p-10">
              <p className="eyebrow">Mission</p>
              <p className="mt-4 font-display text-2xl leading-snug">
                Our mission is to create value for our customers, employees, shareholders and
                communities through the production and sales of products that meet and exceed
                international standards, without compromising our core values.
              </p>
            </div>
            <div className="bg-background p-10">
              <p className="eyebrow">Vision</p>
              <p className="mt-4 font-display text-2xl leading-snug">
                Our vision is to become a world-class Nigerian manufacturer, renowned globally
                for delivering premium-quality tiles and setting the benchmark for excellence,
                innovation, and reliability in the building materials industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">03 — The range</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              Sizes &amp; finishes.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-10">
            <div>
              <p className="eyebrow">Sizes</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["600×1200", "600×600", "400×400", "300×600", "300×300"].map((s) => (
                  <span
                    key={s}
                    className="border border-border px-4 py-2 text-[12px] font-medium tabular-nums uppercase tracking-[0.14em]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Finishes</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Matt", "Gloss", "Rustic", "Polished"].map((s) => (
                  <span
                    key={s}
                    className="border border-border px-4 py-2 text-[12px] font-medium uppercase tracking-[0.14em]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="border-t border-border pt-6 text-[13.5px] leading-relaxed text-muted-foreground">
              Attribute highlights reported for the range: 0.5% water absorption ratio,
              resistance to crazing, surface and deep abrasion, stain and chemical resistance,
              and thermal shock.
            </div>
          </div>
        </div>

        <div className="max-frame container-edge mt-16">
          <Link
            to="/collections"
            className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
          >
            Explore the collections <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

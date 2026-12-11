import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ShowroomGallery } from "@/components/site/ShowroomGallery";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CONTACT } from "@/data/collections";
import { showrooms } from "@/data/showrooms";

export const Route = createFileRoute("/showrooms")({
  head: () => ({
    meta: [
      { title: "Our Showrooms - CDK Integrated Industries" },
      {
        name: "description",
        content: "Visit CDK showrooms in Sagamu, Ogun State and Abuja (address coming soon).",
      },
      { property: "og:title", content: "Our Showrooms - CDK Integrated Industries" },
      {
        property: "og:description",
        content: "Visit CDK showrooms in Sagamu, Ogun State and Abuja (address coming soon).",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ShowroomsPage,
});

function mapsUrl(addressLines: readonly string[]) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLines.join(", "))}`;
}

function ShowroomContact() {
  return (
    <div className="mt-6 space-y-2 text-sm leading-relaxed text-muted-foreground">
      {CONTACT.phones.map((phone) => (
        <p key={phone}>
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-foreground">
            {phone}
          </a>
        </p>
      ))}
      <p>
        <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground">
          {CONTACT.email}
        </a>
      </p>
    </div>
  );
}

function ShowroomsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <PageHero page="showrooms">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">Where to buy</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Our Showrooms.
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
            Visit a CDK showroom to see the range, handle samples and speak to our team.
          </p>
        </div>
      </PageHero>

      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">Our Showrooms</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {showrooms.map((showroom) => (
              <article key={showroom.slug} className="border border-border p-6 md:p-8">
                <ShowroomGallery showroomName={showroom.name} images={showroom.images} />
                <h3 className="mt-8 font-display text-2xl">{showroom.name}</h3>
                <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-muted-foreground">
                  {showroom.addressLines.map((line) => <p key={line}>{line}</p>)}
                </address>
                <ShowroomContact />
                <p className="mt-6 text-sm text-muted-foreground">
                  {showroom.slug === "sagamu" ? "Opening hours to be confirmed" : "To be confirmed"}
                </p>
                {showroom.slug === "sagamu" && (
                  <a
                    href={mapsUrl(showroom.addressLines)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex border-b border-foreground pb-1 text-sm font-medium"
                  >
                    Open in Maps
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 text-surface-foreground">
        <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">02 — Trade terms</p>
            <h2 className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)]">
              Trade &amp; distributor enquiries
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              CDK Integrated Industries manufactures, distributes, and exports premium
              porcelain tiles produced from top-grade raw materials on cutting-edge
              technology. Apply for CDK trade terms — consistent supply and showroom support
              for activated dealers.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:col-start-7">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
            >
              Apply for trade terms <span aria-hidden>→</span>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
            >
              See the range <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

import { Link } from "@tanstack/react-router";
import { CONTACT, CATALOGUE_PDF, TECH_SPEC_PDF, collections } from "@/data/collections";
import cdkLogo from "@/assets/cdk-logo.png.asset.json";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-ink-foreground">
      <div className="max-frame container-edge py-24">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="inline-flex items-center bg-bone px-4 py-2.5">
              <img src={cdkLogo.url} alt="CDK Integrated Industries" className="h-8 w-auto" />
            </span>
            <p className="eyebrow mt-6 !text-ink-foreground/60">Specify CDK</p>

            <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
              Begin the
              <br />
              specification.
            </h2>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-foreground/70">
              Tell us the project, the audience, and the timeline. A CDK specialist
              responds with samples, datasheets, and the right distributor for your
              location.
            </p>
            <Link
              to="/contact-us"
              className="mt-8 inline-flex items-center gap-3 border border-ink-foreground/40 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink"
            >
              Request Quote <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="grid gap-10 text-[14px] leading-relaxed md:col-span-7 md:grid-cols-3">
            <div>
              <p className="eyebrow !text-ink-foreground/60">Head Office</p>
              <address className="mt-4 not-italic text-ink-foreground/85">
                CDK Integrated Industries Ltd.
                <br />
                {CONTACT.addressLines.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
              </address>
            </div>
            <div>
              <p className="eyebrow !text-ink-foreground/60">Direct</p>
              <ul className="mt-4 space-y-1.5 text-ink-foreground/85">
                {CONTACT.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-ink-foreground">
                      {p}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-ink-foreground">
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
              <p className="eyebrow mt-8 !text-ink-foreground/60">Downloads</p>
              <ul className="mt-4 space-y-1.5 text-ink-foreground/85">
                <li>
                  <a href={CATALOGUE_PDF} target="_blank" rel="noreferrer" className="hover:text-ink-foreground">
                    Tiles Catalogue (PDF)
                  </a>
                </li>
                <li>
                  <a href={TECH_SPEC_PDF} target="_blank" rel="noreferrer" className="hover:text-ink-foreground">
                    Technical Specification (PDF)
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow !text-ink-foreground/60">Site</p>
              <ul className="mt-4 space-y-1.5 text-ink-foreground/85">
                <li><Link to="/" className="hover:text-ink-foreground">Home</Link></li>
                <li><Link to="/collections" className="hover:text-ink-foreground">Collections</Link></li>
                <li><Link to="/company" className="hover:text-ink-foreground">Company</Link></li>
                <li><Link to="/areas" className="hover:text-ink-foreground">Areas</Link></li>
                <li><Link to="/distributors" className="hover:text-ink-foreground">Distributors</Link></li>
                <li><Link to="/tiles-calculator" className="hover:text-ink-foreground">Tile Calculator</Link></li>
                <li><Link to="/faq" className="hover:text-ink-foreground">FAQ</Link></li>
                <li><Link to="/blog" className="hover:text-ink-foreground">Blog</Link></li>
                <li><Link to="/contact-us" className="hover:text-ink-foreground">Contact Us</Link></li>
              </ul>
              <p className="eyebrow mt-8 !text-ink-foreground/60">Featured</p>
              <ul className="mt-4 space-y-1.5 text-ink-foreground/85">
                {collections.slice(0, 4).map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/collections/$slug"
                      params={{ slug: c.slug }}
                      className="hover:text-ink-foreground"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ink-foreground/15 pt-8 text-[11px] uppercase tracking-[0.16em] text-ink-foreground/55 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} CDK Integrated Industries · A Chagoury Group Company</span>
          <div className="flex flex-wrap gap-6">
            <span>SON</span>
            <span>MAN</span>
            <span>NEPC</span>
            <span>EN 14411 / ISO 13006</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

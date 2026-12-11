import { Link } from "@tanstack/react-router";
import { CONTACT } from "@/data/collections";
import { getDefault } from "@/content/registry";
import { footerLogoAsset } from "@/lib/assets";

type FooterLink = { label: string; href: string };

function text(key: string, fallback: string) {
  const value = getDefault(key);
  return typeof value === "string" ? value : fallback;
}

function link(key: string, fallback: FooterLink): FooterLink {
  const value = getDefault(key);
  if (value && typeof value === "object" && !Array.isArray(value) && "label" in value && "href" in value) {
    return { label: String(value.label), href: String(value.href) };
  }
  return fallback;
}

const focusLink = "transition-colors hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-foreground";

export function Footer() {
  const companyLinks = [
    link("global.footer.links.company", { label: "Company", href: "/company" }),
    link("global.footer.links.projects", { label: "Our Projects", href: "/projects" }),
    link("global.footer.links.distributors", { label: "Our Showrooms", href: "/showrooms" }),
    link("global.footer.links.faq", { label: "FAQ", href: "/faq" }),
    link("global.footer.links.blog", { label: "Blog", href: "/blog" }),
  ];
  const exploreLinks = [
    link("global.footer.links.collections", { label: "Collections", href: "/collections" }),
    link("global.footer.compendium_link", { label: "Compendium", href: "/compendium" }),
    link("global.footer.links.calculator", { label: "Tile Calculator", href: "/tiles-calculator" }),
    link("global.footer.links.contact", { label: "Contact Us", href: "/contact-us" }),
  ];
  const quote = link("global.footer.quote", { label: "Request Quote", href: "/contact-us" });
  const copyright = text("global.footer.copyright", "© {{year}} CDK Integrated Industries · A Chagoury Group Company")
    .replaceAll("{{year}}", String(new Date().getFullYear()));

  return (
    <footer id="contact" className="bg-ink text-ink-foreground">
      <div className="max-frame container-edge py-12 md:py-16">
        <div className="flex flex-col gap-6 border-b border-ink-foreground/15 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl leading-tight md:text-4xl">
            {text("global.footer.title", "Begin the specification.")}
          </h2>
          <Link
            to={quote.href}
            className={`inline-flex w-fit items-center gap-3 border border-ink-foreground/40 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] hover:bg-ink-foreground hover:text-ink ${focusLink}`}
          >
            {quote.label}<span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 py-10 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link to="/" aria-label="CDK Integrated Industries home" className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-foreground">
              <img
                src={footerLogoAsset.src}
                alt={footerLogoAsset.alt}
                width={footerLogoAsset.width}
                height={footerLogoAsset.height}
                className="h-12 w-auto md:h-16"
              />
            </Link>
            <p className="mt-4 text-ink-foreground/75">{text("global.nav.descriptor", "Tiles & Surfaces — Nigeria")}</p>
          </div>

          <div>
            <h3 className="eyebrow !text-ink-foreground/60">{text("global.footer.company_label", "Company")}</h3>
            <ul className="mt-4 space-y-2 text-ink-foreground/85">
              {companyLinks.map((item) => <li key={item.href}><Link to={item.href} className={focusLink}>{item.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow !text-ink-foreground/60">{text("global.footer.explore_label", "Explore")}</h3>
            <ul className="mt-4 space-y-2 text-ink-foreground/85">
              {exploreLinks.map((item) => <li key={item.href}><Link to={item.href} className={focusLink}>{item.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow !text-ink-foreground/60">{text("global.footer.office_label", "Contact")}</h3>
            <address className="mt-4 not-italic text-ink-foreground/85">
              <span className="font-medium text-ink-foreground">{text("global.footer.office_name", "CDK Integrated Industries Ltd.")}</span><br />
              {CONTACT.addressLines.map((line) => <span key={line}>{line}<br /></span>)}
            </address>
            <ul className="mt-3 space-y-1 text-ink-foreground/85">
              {CONTACT.phones.map((phone) => <li key={phone}><a href={`tel:${phone.replace(/\s/g, "")}`} className={focusLink}>{phone}</a></li>)}
              <li><a href={`mailto:${CONTACT.email}`} className={focusLink}>{CONTACT.email}</a></li>
            </ul>
            <Link to="/showrooms" className={`mt-3 inline-block text-ink-foreground/85 ${focusLink}`}>
              {text("global.footer.showrooms_line", "Showrooms: Sagamu / Abuja")}
            </Link>
          </div>
        </div>

        <div className="border-t border-ink-foreground/15 pt-6 text-center text-xs text-ink-foreground/55 sm:text-left">
          {copyright}
        </div>
      </div>
    </footer>
  );
}

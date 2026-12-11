import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { collections } from "@/data/collections";
import { COMPENDIUM_LABEL, COMPENDIUM_NAV } from "@/data/compendium";

const aboutLinks = [
  { to: "/company", label: "Company" },
  { to: "/projects", label: "Our Projects" },
  { to: "/showrooms", label: "Our Showrooms" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

const dropdownFrame =
  "invisible absolute left-1/2 top-full z-40 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

export function Nav() {
  const [open, setOpen] = useState(false);
  const isPackagingPage = useLocation({
    select: (location) => location.pathname === "/compendium/packaging",
  });
  const foreground = isPackagingPage ? "text-foreground" : "text-ink-foreground";
  const foregroundMuted = isPackagingPage ? "text-foreground/85" : "text-ink-foreground/85";
  const hoverForeground = isPackagingPage ? "hover:text-foreground" : "hover:text-ink-foreground";

  return (
    <header className={`absolute inset-x-0 top-0 z-30 ${isPackagingPage ? "bg-background/90 backdrop-blur-sm" : ""}`}>
      <div className={`max-frame container-edge flex items-center justify-between py-6 ${foreground}`}>
        <Link to="/" className="-ml-1 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-3">
          <img
            src={isPackagingPage ? "/images/brand/cdk-logo.webp" : "/images/brand/cdk-logo-white.webp"}
            alt="CDK Integrated Industries"
            className="h-16 w-auto"
          />

          <span className={`hidden h-3 w-px ${isPackagingPage ? "bg-foreground/40" : "bg-ink-foreground/40"} sm:block`} />
          <span className={`whitespace-nowrap text-xs uppercase tracking-[0.22em] ${foregroundMuted}`}>
            Tiles &amp; Surfaces — Nigeria
          </span>
        </Link>

        <nav className={`hidden items-center gap-6 whitespace-nowrap text-sm font-medium ${foregroundMuted} md:flex`}>
          {/* About Us dropdown */}
          <div className="group relative">
            <Link to="/company" className={hoverForeground}>
              About Us
            </Link>
            <div className={dropdownFrame}>
              <div className="w-56 border border-ink-foreground/15 bg-ink p-6 text-sm shadow-2xl">
                <div className="flex flex-col gap-2.5">
                  {aboutLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="text-ink-foreground/75 transition-colors hover:text-ink-foreground"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/company"
                  className="mt-3 block border-t border-ink-foreground/15 pt-3 text-xs uppercase tracking-[0.16em] text-ink-foreground/60 hover:text-ink-foreground"
                >
                  About CDK →
                </Link>
              </div>
            </div>
          </div>

          {/* Collections dropdown */}
          <div className="group relative">
            <Link to="/collections" className={hoverForeground}>
              Collections
            </Link>
            <div className={dropdownFrame}>
              <div className="max-h-[70vh] w-64 overflow-y-auto border border-ink-foreground/15 bg-ink p-6 text-sm shadow-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-ink-foreground/50">
                  The Collections
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {collections.map((c) => (
                    <Link
                      key={c.slug}
                      to="/collections/$slug"
                      params={{ slug: c.slug }}
                      className="text-ink-foreground/75 transition-colors hover:text-ink-foreground"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/collections"
                  className="mt-3 block border-t border-ink-foreground/15 pt-3 text-xs uppercase tracking-[0.16em] text-ink-foreground/60 hover:text-ink-foreground"
                >
                  All collections →
                </Link>
              </div>
            </div>
          </div>

          {/* Compendium dropdown */}
          <div className="group relative">
            <a href="/compendium/" className={hoverForeground}>{COMPENDIUM_LABEL}</a>
            <div className={dropdownFrame}>
              <div className="w-[min(78vw,980px)] border border-ink-foreground/15 bg-ink p-6 text-sm shadow-2xl">
                <a href="/compendium/" className="mb-5 inline-block border-b border-ink-foreground/15 pb-3 text-xs uppercase tracking-[0.16em] text-ink-foreground/60 hover:text-ink-foreground">Compendium overview →</a>
                <div className="grid grid-cols-5 gap-5">
                  {COMPENDIUM_NAV.map((page) => <div key={page.slug}>
                    <a href={`/compendium/${page.slug}`} className="font-medium text-ink-foreground hover:underline">{page.title}</a>
                    <ul className="mt-3 space-y-2">{page.sections.map((section) => <li key={section.id}><a href={`/compendium/${page.slug}#${section.id}`} className="text-xs leading-snug text-ink-foreground/65 hover:text-ink-foreground">{section.label}</a></li>)}</ul>
                  </div>)}
                </div>
              </div>
            </div>
          </div>

          <Link to="/contact-us" className={hoverForeground}>
            Contact Us
          </Link>
          <Link to="/tiles-calculator" className={hoverForeground}>
            Tiles Calculator
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact-us"
            className={`group hidden items-center gap-2 whitespace-nowrap border px-4 py-2 text-sm font-medium uppercase tracking-[0.16em] transition-colors sm:inline-flex ${isPackagingPage ? "border-foreground/30 text-foreground hover:bg-foreground hover:text-background" : "border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground hover:text-ink"}`}
          >
            Request Quote
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex items-center justify-center border p-2 md:hidden ${isPackagingPage ? "border-foreground/30 text-foreground" : "border-ink-foreground/30 text-ink-foreground"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute inset-x-0 top-full z-40 border-y border-ink-foreground/15 bg-ink px-6 pb-8 pt-4 text-ink-foreground md:hidden">
          <nav className="flex flex-col gap-4 text-base font-medium">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-foreground/50">About Us</p>
            {aboutLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap pl-4 text-sm text-ink-foreground/70"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/company" onClick={() => setOpen(false)}>
              About Us
            </Link>
            <Link to="/collections" onClick={() => setOpen(false)}>
              Collections
            </Link>
            {collections.map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap pl-4 text-sm text-ink-foreground/70"
              >
                {c.name}
              </Link>
            ))}
            <details className="group border-t border-ink-foreground/15 pt-4">
              <summary className="cursor-pointer list-none">{COMPENDIUM_LABEL}</summary>
              <a href="/compendium/" onClick={() => setOpen(false)} className="mt-4 block pl-4 text-sm text-ink-foreground/70">Compendium overview</a>
              <div className="mt-3 space-y-4 pl-4">{COMPENDIUM_NAV.map((page) => <div key={page.slug}>
                <a href={`/compendium/${page.slug}`} onClick={() => setOpen(false)} className="block text-sm">{page.title}</a>
                <ul className="mt-2 space-y-2 border-l border-ink-foreground/20 pl-3">{page.sections.map((section) => <li key={section.id}><a href={`/compendium/${page.slug}#${section.id}`} onClick={() => setOpen(false)} className="text-xs text-ink-foreground/65">{section.label}</a></li>)}</ul>
              </div>)}</div>
            </details>
            <Link to="/contact-us" onClick={() => setOpen(false)}>
              Contact Us
            </Link>
            <Link to="/tiles-calculator" onClick={() => setOpen(false)}>
              Tiles Calculator
            </Link>
            <Link to="/contact-us" onClick={() => setOpen(false)} className="text-ink-foreground">
              Request Quote →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

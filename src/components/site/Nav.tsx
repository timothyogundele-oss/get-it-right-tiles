import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { collections } from "@/data/collections";
import cdkLogo from "@/assets/cdk-logo.png.asset.json";

const aboutLinks = [
  { to: "/company", label: "Company" },
  { to: "/areas", label: "Areas" },
  { to: "/distributors", label: "Distributors" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
] as const;

const dropdownFrame =
  "invisible absolute left-1/2 top-full z-40 -translate-x-1/2 pt-4 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="max-frame container-edge flex items-center justify-between py-6 text-ink-foreground">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex items-center bg-bone px-3 py-2">
            <img
              src={cdkLogo.url}
              alt="CDK Integrated Industries"
              className="h-7 w-auto"
            />
          </span>

          <span className="hidden h-3 w-px bg-ink-foreground/40 sm:block" />
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-ink-foreground/70 sm:block">
            Tiles &amp; Surfaces — Nigeria
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-[13px] font-medium text-ink-foreground/85 md:flex">
          {/* About Us dropdown */}
          <div className="group relative">
            <Link to="/company" className="hover:text-ink-foreground">
              About Us
            </Link>
            <div className={dropdownFrame}>
              <div className="w-56 border border-ink-foreground/15 bg-ink p-6 text-[13px] shadow-2xl">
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
                  className="mt-3 block border-t border-ink-foreground/15 pt-3 text-[11px] uppercase tracking-[0.16em] text-ink-foreground/60 hover:text-ink-foreground"
                >
                  About CDK →
                </Link>
              </div>
            </div>
          </div>

          {/* Collections dropdown */}
          <div className="group relative">
            <Link to="/collections" className="hover:text-ink-foreground">
              Collections
            </Link>
            <div className={dropdownFrame}>
              <div className="max-h-[70vh] w-64 overflow-y-auto border border-ink-foreground/15 bg-ink p-6 text-[13px] shadow-2xl">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink-foreground/50">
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
                  className="mt-3 block border-t border-ink-foreground/15 pt-3 text-[11px] uppercase tracking-[0.16em] text-ink-foreground/60 hover:text-ink-foreground"
                >
                  All collections →
                </Link>
              </div>
            </div>
          </div>

          <Link to="/contact-us" className="hover:text-ink-foreground">
            Contact Us
          </Link>
          <Link to="/tiles-calculator" className="hover:text-ink-foreground">
            Tiles Calculator
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact-us"
            className="group hidden items-center gap-2 border border-ink-foreground/30 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink sm:inline-flex"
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
            className="inline-flex items-center justify-center border border-ink-foreground/30 p-2 text-ink-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute inset-x-0 top-full z-40 border-y border-ink-foreground/15 bg-ink px-6 pb-8 pt-4 text-ink-foreground md:hidden">
          <nav className="flex flex-col gap-4 text-[15px] font-medium">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">About Us</p>
            {aboutLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="pl-4 text-[13.5px] text-ink-foreground/70"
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
                className="pl-4 text-[13.5px] text-ink-foreground/70"
              >
                {c.name}
              </Link>
            ))}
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

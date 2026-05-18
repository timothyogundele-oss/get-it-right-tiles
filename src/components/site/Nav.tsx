import { Link } from "@tanstack/react-router";

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="max-frame container-edge flex items-center justify-between py-6 text-ink-foreground">
        <Link to="/" className="flex items-baseline gap-3">
          <span className="font-display text-2xl leading-none tracking-tight text-ink-foreground">CDK</span>
          <span className="hidden h-3 w-px bg-ink-foreground/40 sm:block" />
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-ink-foreground/70 sm:block">
            Tiles &amp; Surfaces — Nigeria
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-[13px] font-medium text-ink-foreground/85 md:flex">
          <Link to="/collections" className="hover:text-ink-foreground">Collections</Link>
          <a href="#projects" className="hover:text-ink-foreground">Reference Projects</a>
          <a href="#specification" className="hover:text-ink-foreground">Specification</a>
          <a href="#heritage" className="hover:text-ink-foreground">Heritage</a>
          <a href="#contact" className="hover:text-ink-foreground">Contact</a>
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 border border-ink-foreground/30 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink"
        >
          Specify CDK
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </header>
  );
}

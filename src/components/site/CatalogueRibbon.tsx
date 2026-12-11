import { useEffect, useMemo, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { collections } from "@/data/collections";
import { brochureSizesMb } from "@/data/brochure-sizes";
import { collectionAssetPaths, collectionSlugs, type CollectionSlug } from "@/lib/assets";
import { getDefault } from "@/content/registry";

// Add public paths here when the ribbon should also appear on another route.
export const RIBBON_ROUTES = ["/", "/collections", "/showrooms"] as const;

function text(key: string, fallback: string) {
  const value = getDefault(key);
  return typeof value === "string" ? value : fallback;
}

function isRibbonRoute(pathname: string) {
  return RIBBON_ROUTES.includes(pathname as (typeof RIBBON_ROUTES)[number]) ||
    (pathname.startsWith("/collections/") && pathname.split("/").filter(Boolean).length === 2);
}

export function CatalogueRibbon() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasOpen = useRef(false);

  const items = useMemo(() => collections
    .filter((collection) => collectionSlugs.includes(collection.slug as CollectionSlug) && brochureSizesMb[collection.slug] !== undefined)
    .map((collection) => {
      const paths = collectionAssetPaths(collection.slug as CollectionSlug);
      return { slug: collection.slug, name: collection.name, cover: collection.cover ?? paths.cover, brochure: paths.brochure, size: brochureSizesMb[collection.slug] };
    }), []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) tabRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    panelRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    if (mobile) document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); }
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]');
        if (!focusable.length) { event.preventDefault(); panelRef.current.focus(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobile, open]);

  useEffect(() => () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  function cancelTimers() {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  }

  function openOnHover() {
    if (mobile) return;
    cancelTimers();
    openTimer.current = setTimeout(() => setOpen(true), 150);
  }

  function closeOnLeave() {
    if (mobile) return;
    if (openTimer.current) clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 300);
  }

  if (!isRibbonRoute(pathname) || footerVisible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed right-0 top-0 z-20 print:hidden md:top-1/2 md:-translate-y-1/2"
      onPointerEnter={openOnHover}
      onPointerLeave={closeOnLeave}
    >
      {mobile && open && <div aria-hidden="true" className="fixed inset-0 z-[-10] bg-ink/45" onClick={() => setOpen(false)} />}
      <section
        ref={panelRef}
        id="catalogue-ribbon-panel"
        aria-labelledby="catalogue-ribbon-heading"
        aria-modal={mobile ? true : undefined}
        role={mobile ? "dialog" : undefined}
        tabIndex={-1}
        className={`fixed right-0 top-0 z-0 flex h-dvh w-[85vw] max-w-[360px] flex-col border-l border-border bg-background text-foreground shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none md:absolute md:right-[52px] md:top-1/2 md:h-auto md:max-h-[80vh] md:w-[340px] md:max-w-none md:-translate-y-1/2 md:border md:duration-200 ${open ? "translate-x-0 md:translate-x-0" : "translate-x-full md:translate-x-[calc(100%+52px)]"}`}
      >
        <header className="flex items-start justify-between border-b border-border px-5 py-5 md:px-6">
          <div>
            <h2 id="catalogue-ribbon-heading" className="font-display text-2xl">{text("global.ribbon.title", "Collection catalogues")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{text("global.ribbon.subtitle", "View or download a brochure")}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close catalogues" className="rounded-sm p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <ul className="max-h-[70vh] flex-1 divide-y divide-border overflow-y-auto md:flex-none">
          {items.map((item) => (
            <li key={item.slug} className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 gap-y-2 px-5 py-3.5 md:px-6">
              <img src={item.cover} alt="" width={40} height={40} loading="lazy" className="row-span-2 h-10 w-10 object-cover" />
              <div className="min-w-0 self-center">
                <p className="truncate text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.size.toFixed(1)} MB</p>
              </div>
              <div className="col-start-2 flex gap-4 text-xs font-medium">
                <a href={item.brochure} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">{text("global.ribbon.view", "View")}</a>
                <a href={item.brochure} download className="underline underline-offset-4 hover:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">{text("global.ribbon.download", "Download")}</a>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <button
        ref={tabRef}
        type="button"
        aria-expanded={open}
        aria-controls="catalogue-ribbon-panel"
        aria-label={text("global.ribbon.tab_label", "Get LookBook")}
        onClick={() => { cancelTimers(); setOpen((value) => !value); }}
        onFocus={openOnHover}
        className="relative z-10 flex items-center gap-2 border border-r-0 border-ink-foreground/20 bg-ink px-2 py-3 text-ink-foreground shadow-lg transition-colors hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:px-3"
      >
        <Download size={16} aria-hidden="true" />
        <span className="hidden whitespace-nowrap text-xs font-medium md:inline">{text("global.ribbon.tab_label", "Get LookBook")}</span>
      </button>
    </div>
  );
}

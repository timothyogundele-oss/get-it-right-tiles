import { useEffect, useState } from "react";

export type ContentSection = { id: string; label: string };

export function SectionContents({ sections }: { sections: readonly ContentSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible?.target.id) setActive(visible.target.id);
    }, { rootMargin: "-18% 0px -68% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  return <>
    <nav aria-label="On this page" className="sticky top-0 z-20 -mx-5 flex gap-2 overflow-x-auto border-b border-border bg-background/95 px-5 py-3 backdrop-blur md:hidden">
      {sections.map((section) => <a key={section.id} href={`#${section.id}`} className={`shrink-0 border px-3 py-2 text-xs ${active === section.id ? "border-ink bg-ink text-ink-foreground" : "border-border"}`}>{section.label}</a>)}
    </nav>
    <nav aria-label="On this page" className="sticky top-10 hidden self-start border-l border-border pl-5 md:block">
      <p className="eyebrow mb-4">On this page</p><ul className="space-y-3">{sections.map((section) => <li key={section.id}><a href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined} className={`text-sm transition-colors ${active === section.id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{section.label}</a></li>)}</ul>
    </nav>
  </>;
}

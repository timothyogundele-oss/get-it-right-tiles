import type { ReactNode } from "react";

export function Callout({ children, title }: { children: ReactNode; title?: string }) {
  return <aside className="border-l-2 border-clay bg-bone px-6 py-5 text-sm leading-relaxed">{title && <p className="eyebrow mb-2">{title}</p>}{children}</aside>;
}

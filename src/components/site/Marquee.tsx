export function Marquee() {
  const items = [
    "EN 14411 / ISO 13006",
    "Water Absorption ≤ 0.5%",
    "Rectified Edge",
    "PEI Class IV–V",
    "DCOF Compliant",
    "Manufactured in Nigeria",
    "Chagoury Group",
  ];
  return (
    <div className="border-y border-border bg-surface py-3 text-surface-foreground">
      <div className="max-frame container-edge flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {items.map((i, idx) => (
          <span key={i} className="flex items-center gap-8">
            {idx > 0 && <span className="hidden h-1 w-1 rounded-full bg-rule sm:inline-block" />}
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

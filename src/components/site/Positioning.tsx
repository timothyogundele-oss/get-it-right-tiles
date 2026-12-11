import { homeImageAssets } from "@/lib/assets";

export function Positioning() {
  return (
    <section className="bg-background py-28">
      <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">01 — The Brief</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.75rem)]">
            A floor specified today
            <br />
            <span className="italic text-muted-foreground">will be judged in 2040.</span>
          </h2>
        </div>

        <div className="space-y-6 text-[15.5px] leading-relaxed text-foreground/80 md:col-span-6 md:col-start-7">
          <p>
            Tile is the single longest-lived material decision on a project. It outlasts
            the furniture, the fixtures, the paint, and most of the people who specified
            it. Choosing on price alone is a debt the building inherits — re-laid lobbies,
            crazed glaze in year three, slip claims in year five, replacement runs that no
            longer match.
          </p>
          <p>
            CDK is engineered against that outcome. Rectified porcelain, sub-half-percent
            absorption, manufactured to European specification on Nigerian soil. We are
            not the cheapest tile in the market. We are the one you do not have to
            replace.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-border pt-8 text-foreground sm:grid-cols-4">
            <Stat value="≤ 0.5%" label="Water absorption" />
            <Stat value="14411" label="EN / ISO standard" />
            <Stat value="V" label="PEI abrasion class" />
            <Stat value="1973" label="Chagoury Group, est." />
          </div>
        </div>
      </div>

      <div className="mt-24">
        <img
          src={homeImageAssets.positioning.src}
          alt={homeImageAssets.positioning.alt}
          width={1920}
          height={900}
          loading="lazy"
          className="h-[58vh] w-full object-cover"
        />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl leading-none tracking-tight">{value}</div>
      <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{label}</div>
    </div>
  );
}

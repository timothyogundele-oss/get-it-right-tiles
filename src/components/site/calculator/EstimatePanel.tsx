import { Link } from "@tanstack/react-router";
import { calculatorCopy as copy } from "@/data/calculator-copy";
import { formatM2, type CalculationResult, type Wastage } from "@/lib/tiles-calculator";

type Props = { result: CalculationResult; wastage: Wastage; onDownload: () => void; onReset: () => void };
const whole = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export function EstimatePanel({ result, wastage, onDownload, onReset }: Props) {
  const hasEstimate = result.groups.length > 0 && !result.wastageError;
  const wastageDescription = wastage.mode === "percent"
    ? copy["calculator.wastage.percent_format"].replace("{value}", String(wastage.percent))
    : copy["calculator.wastage.extra_format"].replace("{value}", String(wastage.extraTiles));

  return (
    <aside className="h-fit border border-border bg-card p-6 lg:sticky lg:top-8 lg:p-7" aria-live="polite" aria-atomic="true">
      <h2 className="font-display text-3xl">{copy["calculator.estimate.title"]}</h2>
      {!hasEstimate ? <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{copy["calculator.estimate.prompt"]}</p> : <>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5">
          <div><dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{copy["calculator.estimate.area"]}</dt><dd className="mt-2 font-display text-3xl tabular-nums">{formatM2(result.totalNetM2)} m²</dd></div>
          <div><dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{copy["calculator.estimate.cartons"]}</dt><dd className="mt-2 font-display text-3xl tabular-nums">{whole.format(result.totalCartons)}</dd></div>
        </dl>
        {result.groups.length > 1 && <ul className="mt-5 divide-y divide-border border-b border-border">
          {result.groups.map((group) => <li key={group.tile.key} className="flex justify-between gap-4 py-3 text-sm"><span>{group.tile.label}</span><span className="font-medium tabular-nums">{whole.format(group.cartons)} {copy["calculator.estimate.carton_unit"]}</span></li>)}
        </ul>}

        <div className="mt-5 space-y-3">
          {result.groups.map((group) => <details key={group.tile.key} className="border-b border-border pb-3 last:border-b-0">
            <summary className="cursor-pointer text-sm font-medium underline decoration-border underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{copy["calculator.estimate.details"]} · {group.tile.label}</summary>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              <dt className="text-muted-foreground">{copy["calculator.estimate.tiles"]}</dt><dd>{whole.format(group.tiles)}</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.wastage"]}</dt><dd>{whole.format(group.wastageTiles)} {copy["calculator.estimate.tile_unit"]} ({wastageDescription})</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.area_waste"]}</dt><dd>{formatM2(group.areaWithWastageM2)} m²</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.supplied"]}</dt><dd>{formatM2(group.suppliedM2)} m²</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.spare"]}</dt><dd>{whole.format(group.spareTiles)}</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.weight"]}</dt><dd>{whole.format(group.weightKg)} {copy["calculator.unit.weight"]}</dd>
              <dt className="text-muted-foreground">{copy["calculator.estimate.pallets"]}</dt><dd>{group.pallets.toFixed(1)}</dd>
            </dl>
          </details>)}
        </div>
      </>}

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{copy["calculator.estimate.carton_note"]}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{copy["calculator.disclaimer"]}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onDownload} disabled={!hasEstimate} className="bg-ink px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ink-foreground transition-colors hover:bg-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50">{copy["calculator.button.download"]}</button>
        <Link to="/contact-us" className="border border-border px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{copy["calculator.button.quote"]}</Link>
        <button type="button" onClick={onReset} className="px-3 py-3 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{copy["calculator.button.reset"]}</button>
      </div>
    </aside>
  );
}

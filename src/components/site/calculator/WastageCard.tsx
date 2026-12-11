import { useState } from "react";
import { calculatorCopy as copy } from "@/data/calculator-copy";
import type { Wastage } from "@/lib/tiles-calculator";

type Props = { value: Wastage; onChange: (value: Wastage) => void; error: string | null };
const inputClass = "mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm tabular-nums outline-none focus-visible:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function WastageCard({ value, onChange, error }: Props) {
  const [custom, setCustom] = useState(false);
  const percent = value.mode === "percent" ? String(value.percent) : "10";

  return (
    <section className="border border-border bg-background p-5 sm:p-6">
      <h2 className="font-display text-2xl">{copy["calculator.wastage.title"]}</h2>
      <div role="group" aria-label={copy["calculator.wastage.title"]} className="mt-4 inline-flex border border-border">
        <button type="button" aria-pressed={value.mode === "percent"} onClick={() => onChange({ mode: "percent", percent: percent })} className={`px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${value.mode === "percent" ? "bg-ink text-ink-foreground" : "hover:bg-bone"}`}>{copy["calculator.wastage.percent_mode"]}</button>
        <button type="button" aria-pressed={value.mode === "tiles"} onClick={() => onChange({ mode: "tiles", extraTiles: value.mode === "tiles" ? value.extraTiles : "0" })} className={`px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${value.mode === "tiles" ? "bg-ink text-ink-foreground" : "hover:bg-bone"}`}>{copy["calculator.wastage.tiles_mode"]}</button>
      </div>

      {value.mode === "percent" ? <div className="mt-5">
        <label htmlFor="wastage-preset" className="block text-sm">{copy["calculator.wastage.percent"]}</label>
        <select id="wastage-preset" value={custom ? "custom" : percent} onChange={(event) => {
          if (event.target.value === "custom") {
            setCustom(true);
            onChange({ mode: "percent", percent });
          } else {
            setCustom(false);
            onChange({ mode: "percent", percent: event.target.value });
          }
        }} className={inputClass}>
          {[0, 5, 10, 15, 20].map((amount) => <option key={amount} value={amount}>{amount}%</option>)}
          <option value="custom">{copy["calculator.wastage.custom"]}</option>
        </select>
        {custom && <label htmlFor="wastage-custom" className="mt-4 block text-sm">
          {copy["calculator.wastage.custom_label"]}
          <input id="wastage-custom" type="text" inputMode="decimal" value={percent} onChange={(event) => onChange({ mode: "percent", percent: event.target.value })} aria-invalid={Boolean(error)} aria-describedby={error ? "wastage-error" : undefined} className={inputClass} />
        </label>}
      </div> : <label htmlFor="wastage-extra" className="mt-5 block text-sm">
        {copy["calculator.wastage.extra"]}
        <input id="wastage-extra" type="text" inputMode="numeric" value={String(value.extraTiles)} onChange={(event) => onChange({ mode: "tiles", extraTiles: event.target.value })} aria-invalid={Boolean(error)} aria-describedby={`wastage-help${error ? " wastage-error" : ""}`} className={inputClass} />
        <span id="wastage-help" className="mt-2 block text-xs text-muted-foreground">{copy["calculator.wastage.extra_help"]}</span>
      </label>}
      {error && <p id="wastage-error" className="mt-2 text-sm text-destructive" role="alert">{copy["calculator.error.wastage"]}</p>}
    </section>
  );
}

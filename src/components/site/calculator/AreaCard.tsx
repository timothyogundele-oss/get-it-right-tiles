import { calculatorCopy as copy } from "@/data/calculator-copy";
import { parseDecimal, TILE_OPTIONS, validateLine, type CalculatorLine, type LineField } from "@/lib/tiles-calculator";

type Props = {
  line: CalculatorLine;
  index: number;
  count: number;
  touched: boolean;
  firstFieldRef: (node: HTMLInputElement | null) => void;
  onChange: (line: CalculatorLine) => void;
  onRemove: () => void;
  onTouch: () => void;
};

const fieldClass = "mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm tabular-nums outline-none focus-visible:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function AreaCard({ line, index, count, touched, firstFieldRef, onChange, onRemove, onTouch }: Props) {
  const validation = validateLine(line);
  const title = copy["calculator.area.title"].replace("{number}", String(index + 1));

  function fieldError(field: LineField) {
    const code = validation.errors[field];
    return touched && code ? copy[`calculator.error.${code}` as keyof typeof copy] : undefined;
  }

  const area = validation.areaM2;
  const length = parseDecimal(line.lengthM);
  const other = parseDecimal(line.otherM);
  const tile = TILE_OPTIONS.find((option) => option.key === line.tileKey);

  return (
    <article className="border border-border bg-background p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl">{title}</h3>
        {count > 1 && <button type="button" onClick={onRemove} aria-label={copy["calculator.area.remove"].replace("{number}", String(index + 1))} className="inline-flex h-9 w-9 items-center justify-center border border-border text-lg hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">×</button>}
      </div>

      <div className="mt-5">
        <span className="eyebrow">{copy["calculator.area.surface"].replace("{number}", String(index + 1))}</span>
        <div role="group" aria-label={copy["calculator.area.surface"].replace("{number}", String(index + 1))} className="mt-2 inline-flex border border-border">
          {(["floor", "wall"] as const).map((surface) => <button key={surface} type="button" aria-pressed={line.surface === surface} onClick={() => onChange({ ...line, surface })} className={`px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${line.surface === surface ? "bg-ink text-ink-foreground" : "hover:bg-bone"}`}>{copy[`calculator.area.${surface}`]}</button>)}
        </div>
      </div>

      <label className="mt-5 block text-sm" htmlFor={`area-name-${line.id}`}>
        {copy["calculator.area.name"]}
        <input id={`area-name-${line.id}`} value={line.name ?? ""} maxLength={40} onChange={(event) => onChange({ ...line, name: event.target.value })} onBlur={onTouch} placeholder={copy["calculator.area.name_placeholder"]} aria-invalid={Boolean(fieldError("name"))} aria-describedby={fieldError("name") ? `area-name-error-${line.id}` : undefined} className={fieldClass} />
        {fieldError("name") && <span id={`area-name-error-${line.id}`} className="mt-1 block text-sm text-destructive">{fieldError("name")}</span>}
      </label>

      {line.mode === "dimensions" ? <>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm" htmlFor={`area-length-${line.id}`}>
            {copy["calculator.area.length"]}
            <input ref={firstFieldRef} id={`area-length-${line.id}`} type="text" inputMode="decimal" value={line.lengthM ?? ""} onChange={(event) => onChange({ ...line, lengthM: event.target.value })} onBlur={onTouch} aria-invalid={Boolean(fieldError("lengthM"))} aria-describedby={`area-help-${line.id}${fieldError("lengthM") ? ` area-length-error-${line.id}` : ""}`} className={fieldClass} />
            {fieldError("lengthM") && <span id={`area-length-error-${line.id}`} className="mt-1 block text-sm text-destructive">{fieldError("lengthM")}</span>}
          </label>
          <label className="block text-sm" htmlFor={`area-other-${line.id}`}>
            {line.surface === "floor" ? copy["calculator.area.width"] : copy["calculator.area.height"]}
            <input id={`area-other-${line.id}`} type="text" inputMode="decimal" value={line.otherM ?? ""} onChange={(event) => onChange({ ...line, otherM: event.target.value })} onBlur={onTouch} aria-invalid={Boolean(fieldError("otherM"))} aria-describedby={`area-help-${line.id}${fieldError("otherM") ? ` area-other-error-${line.id}` : ""}`} className={fieldClass} />
            {fieldError("otherM") && <span id={`area-other-error-${line.id}`} className="mt-1 block text-sm text-destructive">{fieldError("otherM")}</span>}
          </label>
        </div>
        <p id={`area-help-${line.id}`} className="mt-2 text-xs text-muted-foreground">{copy["calculator.area.measurement_help"]}</p>
        <button type="button" onClick={() => onChange({ ...line, mode: "area", areaM2: length !== null && other !== null ? String(length * other) : line.areaM2 })} className="mt-3 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{copy["calculator.area.direct"]}</button>
      </> : <>
        <label className="mt-5 block text-sm" htmlFor={`area-direct-${line.id}`}>
          {copy["calculator.area.area"]}
          <input ref={firstFieldRef} id={`area-direct-${line.id}`} type="text" inputMode="decimal" value={line.areaM2 ?? ""} onChange={(event) => onChange({ ...line, areaM2: event.target.value })} onBlur={onTouch} aria-invalid={Boolean(fieldError("areaM2"))} aria-describedby={fieldError("areaM2") ? `area-direct-error-${line.id}` : undefined} className={fieldClass} />
          {fieldError("areaM2") && <span id={`area-direct-error-${line.id}`} className="mt-1 block text-sm text-destructive">{fieldError("areaM2")}</span>}
        </label>
        <button type="button" onClick={() => onChange({ ...line, mode: "dimensions" })} className="mt-3 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{copy["calculator.area.dimensions"]}</button>
      </>}

      <label className="mt-5 block text-sm" htmlFor={`tile-select-${line.id}`}>
        {copy["calculator.area.tile"]}
        <select id={`tile-select-${line.id}`} value={line.tileKey} onChange={(event) => onChange({ ...line, tileKey: event.target.value })} aria-invalid={Boolean(fieldError("tileKey"))} aria-describedby={`tile-summary-${line.id}${fieldError("tileKey") ? ` tile-error-${line.id}` : ""}`} className={fieldClass}>
          {TILE_OPTIONS.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
        </select>
        {tile && <span id={`tile-summary-${line.id}`} className="mt-2 block text-xs text-muted-foreground">{copy["calculator.area.tile_summary"].replace("{pcs}", String(tile.pcsPerBox)).replace("{area}", tile.m2PerBox.toFixed(2))}</span>}
        {fieldError("tileKey") && <span id={`tile-error-${line.id}`} className="mt-1 block text-sm text-destructive">{fieldError("tileKey")}</span>}
      </label>

      {area !== null && <p className="mt-5 border-t border-border pt-4 font-display text-xl">{copy["calculator.area.computed"].replace("{area}", area.toFixed(2))}</p>}
    </article>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AreaCard } from "@/components/site/calculator/AreaCard";
import { EstimatePanel } from "@/components/site/calculator/EstimatePanel";
import { WastageCard } from "@/components/site/calculator/WastageCard";
import { calculatorCopy as copy } from "@/data/calculator-copy";
import { calculate, formatM2, TILE_OPTIONS, type CalculatorLine, type Wastage } from "@/lib/tiles-calculator";

export const Route = createFileRoute("/tiles-calculator")({
  head: () => ({
    meta: [
      { title: "Tile Calculator — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "Work out how many CDK porcelain tiles and cartons your room needs: select the tile size, enter the room area in square metres, add 10% wastage, and get the result.",
      },
      { property: "og:title", content: "CDK Tile Calculator" },
      {
        property: "og:description",
        content: "Select tile size, enter room area and wastage — get tiles and cartons.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CalculatorPage,
});

function makeLine(id: string): CalculatorLine {
  return { id, surface: "floor", mode: "dimensions", lengthM: "", otherM: "", tileKey: TILE_OPTIONS[0].key };
}

function CalculatorPage() {
  const [lines, setLines] = useState<CalculatorLine[]>([makeLine("area-1")]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [wastage, setWastage] = useState<Wastage>({ mode: "percent", percent: 10 });
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const nextId = useRef(2);
  const [focusId, setFocusId] = useState<string | null>(null);
  const result = calculate(lines, wastage);

  useEffect(() => {
    if (focusId) {
      inputRefs.current[focusId]?.focus();
      setFocusId(null);
    }
  }, [focusId, lines.length]);

  const updateLine = (updated: CalculatorLine) => setLines((current) => current.map((line) => line.id === updated.id ? updated : line));
  const addArea = () => {
    if (lines.length >= 10) return;
    const id = `area-${nextId.current++}`;
    setLines((current) => [...current, makeLine(id)]);
    setFocusId(id);
  };
  const removeArea = (id: string) => {
    setLines((current) => current.filter((line) => line.id !== id));
    setTouched((current) => { const next = { ...current }; delete next[id]; return next; });
  };
  const reset = () => {
    nextId.current += 1;
    setLines([makeLine(`area-${nextId.current - 1}`)]);
    setTouched({});
    setWastage({ mode: "percent", percent: 10 });
  };

  const printWastage = wastage.mode === "percent"
    ? copy["calculator.print.percent_format"].replace("{value}", String(wastage.percent))
    : copy["calculator.print.extra_format"].replace("{value}", String(wastage.extraTiles));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="print:hidden"><Nav /></div>

      <div className="print:hidden">
        <PageHero page="tiles-calculator">
          <div className="max-frame container-edge">
            <p className="eyebrow !text-ink-foreground/60">Tools</p>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
              Tile
              <br />
              <span className="italic text-ink-foreground/80">calculator.</span>
            </h1>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-foreground/75">
              Three steps: select the tile size, enter the room details, get the number of
              tiles and cartons to order.
            </p>
          </div>
        </PageHero>
      </div>

      <section className="bg-background py-12 md:py-20 print:hidden">
        <div className="max-frame container-edge grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-start lg:gap-12">
          <div className="space-y-6">
            {lines.map((line, index) => <AreaCard
              key={line.id}
              line={line}
              index={index}
              count={lines.length}
              touched={Boolean(touched[line.id])}
              firstFieldRef={(node) => { inputRefs.current[line.id] = node; }}
              onChange={updateLine}
              onRemove={() => removeArea(line.id)}
              onTouch={() => setTouched((current) => ({ ...current, [line.id]: true }))}
            />)}
            <div>
              <button type="button" onClick={addArea} disabled={lines.length >= 10} className="border border-border px-4 py-3 text-sm hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50">{copy["calculator.area.add"]}</button>
              {lines.length >= 10 && <p className="mt-2 text-xs text-muted-foreground">{copy["calculator.area.limit"]}</p>}
            </div>
            <WastageCard value={wastage} onChange={setWastage} error={result.wastageError} />
          </div>
          <EstimatePanel result={result} wastage={wastage} onDownload={() => window.print()} onReset={reset} />
        </div>
      </section>

      <article className="hidden p-10 text-black print:block">
        <h1 className="text-3xl font-bold">{copy["calculator.print.title"]}</h1>
        <p className="mt-2 text-sm">{copy["calculator.print.date"]}: {new Date().toLocaleDateString("en-GB")}</p>
        <h2 className="mt-8 text-xl font-bold">{copy["calculator.print.areas"]}</h2>
        <ul className="mt-3 space-y-3">
          {lines.map((line, index) => {
            const tile = TILE_OPTIONS.find((option) => option.key === line.tileKey);
            const measurement = line.mode === "dimensions"
              ? `${line.lengthM ?? ""} × ${line.otherM ?? ""} m`
              : `${line.areaM2 ?? ""} m²`;
            return <li key={line.id} className="border-b border-gray-300 pb-3">
              <p className="font-semibold">{line.name || copy["calculator.area.title"].replace("{number}", String(index + 1))} · {copy[`calculator.area.${line.surface}`]}</p>
              <p>{copy["calculator.print.dimensions"]}: {measurement}</p>
              <p>{copy["calculator.print.tile"]}: {tile?.label ?? ""}</p>
            </li>;
          })}
        </ul>
        <p className="mt-6">{copy["calculator.print.wastage"]}: {printWastage}</p>
        <h2 className="mt-6 text-xl font-bold">{copy["calculator.estimate.title"]}</h2>
        <p className="mt-2">{copy["calculator.print.total_area"]}: {formatM2(result.totalNetM2)} m²</p>
        <p>{copy["calculator.print.total_cartons"]}: {result.totalCartons}</p>
        <h3 className="mt-5 font-bold">{copy["calculator.print.cartons_by_type"]}</h3>
        <ul className="mt-2 space-y-1">{result.groups.map((group) => <li key={group.tile.key}>{group.tile.label}: {group.cartons}</li>)}</ul>
        <p className="mt-8 text-sm">{copy["calculator.disclaimer"]}</p>
      </article>

      <div className="print:hidden"><Footer /></div>
    </main>
  );
}

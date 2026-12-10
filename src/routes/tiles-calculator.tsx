import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { TILE_SIZES, computeTiles, type TileSize, type TileResult } from "@/lib/tiles-calculator";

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

function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [tile, setTile] = useState<TileSize | null>(null);
  const [tileName, setTileName] = useState("");
  const [area, setArea] = useState("");
  const [wastage, setWastage] = useState(true);
  const [result, setResult] = useState<TileResult | null>(null);
  const [error, setError] = useState("");

  const toStep2 = (t: TileSize) => {
    setTile(t);
    setError("");
    setStep(2);
  };

  const calculate = () => {
    const a = parseFloat(area);
    if (!tile) return;
    if (!Number.isFinite(a) || a <= 0) {
      setError("Enter the room area in square metres (e.g. 24.5).");
      return;
    }
    setResult(computeTiles(a, tile, wastage));
    setError("");
    setStep(3);
  };

  const startAgain = () => {
    setStep(1);
    setTile(null);
    setTileName("");
    setArea("");
    setWastage(true);
    setResult(null);
    setError("");
  };

  const StepDot = ({ n, label, active }: { n: number; label: string; active: boolean }) => (
    <div className={`flex items-center gap-3 ${active ? "text-foreground" : "text-muted-foreground"}`}>
      <span
        className={`flex h-8 w-8 items-center justify-center border text-[12px] tabular-nums ${
          active ? "border-ink bg-ink text-ink-foreground" : "border-border"
        }`}
      >
        {n}
      </span>
      <span className="text-[11px] uppercase tracking-[0.16em]">{label}</span>
    </div>
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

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

      <section className="bg-background py-24">
        <div className="max-frame container-edge">
          {/* Steps header */}
          <div className="flex flex-wrap gap-x-10 gap-y-4 border-b border-border pb-6">
            <StepDot n={1} label="Select tile size" active={step === 1} />
            <StepDot n={2} label="Room details" active={step === 2} />
            <StepDot n={3} label="Result" active={step === 3} />
          </div>

          {step === 1 && (
            <div className="mt-12">
              <h2 className="font-display text-3xl">Select the tile size.</h2>
              <p className="mt-3 text-[13.5px] text-muted-foreground">
                Sizes CDK manufactures. Carton quantities for 600×600 (4 tiles) and
                600×1200 (2 tiles) are confirmed; for the others the result shows tiles only.
              </p>
              <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
                {TILE_SIZES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toStep2(t)}
                    className="group flex items-center justify-between bg-background px-8 py-7 text-left transition-colors hover:bg-bone"
                  >
                    <span>
                      <span className="block font-display text-3xl tabular-nums">{t.label}</span>
                      <span className="mt-2 block text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        mm
                        {t.pcsPerBox
                          ? ` · ${t.pcsPerBox} tiles per carton`
                          : " · carton qty on request"}
                      </span>
                    </span>
                    <span aria-hidden className="text-xl transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && tile && (
            <div className="mt-12 max-w-2xl">
              <h2 className="font-display text-3xl">Room details.</h2>
              <p className="mt-3 text-[13.5px] text-muted-foreground">
                Tile size selected: {tile.label} mm.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <label className="eyebrow" htmlFor="tileName">
                    Tile name (optional)
                  </label>
                  <input
                    id="tileName"
                    value={tileName}
                    onChange={(e) => setTileName(e.target.value)}
                    placeholder="e.g. Uni Beige 600×600"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label className="eyebrow" htmlFor="area">
                    Total room area (sqm) *
                  </label>
                  <input
                    id="area"
                    inputMode="decimal"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. 24.5"
                    className="mt-2 w-full border border-border bg-background px-3 py-2.5 text-[14px] tabular-nums outline-none focus:border-ink"
                  />
                </div>
                <label className="flex items-center gap-3 text-[14px]">
                  <input
                    type="checkbox"
                    checked={wastage}
                    onChange={(e) => setWastage(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-ink)]"
                  />
                  Include 10% wastage
                </label>
                {error && <p className="text-[13px] text-destructive">{error}</p>}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={calculate}
                  className="bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
                >
                  Calculate
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
                >
                  ← Back
                </button>
              </div>
            </div>
          )}

          {step === 3 && tile && result && (
            <div className="mt-12 max-w-2xl">
              <h2 className="font-display text-3xl">Result.</h2>
              <p className="mt-3 text-[13.5px] text-muted-foreground">
                {tileName ? `${tileName} — ` : ""}
                {tile.label} mm · room area {area} sqm{wastage ? " · 10% wastage included" : ""}.
              </p>

              <dl className="mt-8 divide-y divide-border border-y border-border">
                <div className="grid grid-cols-2 gap-4 py-5">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Area to cover
                  </dt>
                  <dd className="font-display text-3xl tabular-nums">{result.m2Required} m²</dd>
                </div>
                <div className="grid grid-cols-2 gap-4 py-5">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Tiles to order
                  </dt>
                  <dd className="font-display text-3xl tabular-nums">{result.tiles}</dd>
                </div>
                <div className="grid grid-cols-2 gap-4 py-5">
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Cartons to order
                  </dt>
                  <dd className="font-display text-3xl tabular-nums">
                    {result.boxes ?? "On request"}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-[13px] leading-relaxed text-muted-foreground">
                Figures are indicative. Confirm final quantities with your tiler or CDK sales
                before ordering.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
                >
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={startAgain}
                  className="border border-border px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-ink"
                >
                  Start again
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

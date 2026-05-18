const rows = [
  { k: "Standard", v: "EN 14411 Annex G / ISO 13006 BIa", note: "Dry-pressed porcelain, group BIa" },
  { k: "Water absorption", v: "≤ 0.5%", note: "Per ISO 10545-3" },
  { k: "Modulus of rupture", v: "≥ 35 N/mm²", note: "Per ISO 10545-4" },
  { k: "Abrasion resistance", v: "PEI Class IV–V", note: "Per ISO 10545-7, glazed tiles" },
  { k: "Slip resistance", v: "R10 / R11 · DCOF ≥ 0.42", note: "Per DIN 51130 / ANSI A326.3" },
  { k: "Edge", v: "Rectified", note: "Calibrated for 2 mm joint" },
  { k: "Certification", v: "SON · MAN · NEPC · CE marked", note: "On request" },
];

export function Specification() {
  return (
    <section id="specification" className="bg-background py-28">
      <div className="max-frame container-edge grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">03 — Specification</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)]">
            For the people who write
            <br />
            <span className="italic text-muted-foreground">the schedule of finishes.</span>
          </h2>
          <p className="mt-8 max-w-md text-[14.5px] leading-relaxed text-foreground/75">
            Every CDK SKU is tested and documented to the European norm. Architects and
            specifiers can request the full datasheet, technical drawings, and
            CAD/BIM blocks for any active collection.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:bg-clay"
          >
            Request Datasheet
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <dl className="divide-y divide-border border-y border-border">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-12 gap-4 py-5">
                <dt className="col-span-5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:col-span-4">
                  {r.k}
                </dt>
                <dd className="col-span-7 font-display text-xl tracking-tight sm:col-span-4">
                  {r.v}
                </dd>
                <dd className="col-span-12 text-[13px] text-muted-foreground sm:col-span-4">
                  {r.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

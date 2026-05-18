import residence from "@/assets/project-residence.jpg";
import corporate from "@/assets/project-corporate.jpg";
import hospitality from "@/assets/project-hospitality.jpg";

const projects = [
  {
    img: hospitality,
    sector: "Hospitality",
    title: "Colossus Hotel",
    location: "Lagos, Nigeria",
    spec: "Large-format travertine effect · rectified · PEI V",
  },
  {
    img: corporate,
    sector: "Commercial",
    title: "Corporate Headquarters",
    location: "Lekki Phase 1",
    spec: "Dark veined porcelain slab · polished · 1200×600",
  },
  {
    img: residence,
    sector: "Residential",
    title: "Private Residence",
    location: "Banana Island",
    spec: "Grey marble effect · full-height wall · brass joint",
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-surface py-28 text-surface-foreground">
      <div className="max-frame container-edge">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">02 — Reference Projects</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.75rem)]">
              The proof is on the floor.
            </h2>
          </div>
          <a
            href="#contact"
            className="self-start text-[12px] font-medium uppercase tracking-[0.18em] text-foreground underline-offset-8 hover:underline md:self-end"
          >
            Request full project index →
          </a>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={p.img}
                  alt={`${p.title}, ${p.location}`}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground">
                  {p.sector}
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl">{p.title}</h3>
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {p.location}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{p.spec}</p>
            </article>
          ))}
        </div>

        {/* Testimony */}
        <figure className="mt-28 border-t border-border pt-14">
          <div className="grid gap-10 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">Distributor testimony</p>
            <blockquote className="md:col-span-9">
              <p className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15]">
                <span className="text-clay">“</span>
                CDK tiles are not biscuits like the others. The body is dense, the edge is
                true, the colour holds across runs. When we lay them, we don&rsquo;t go
                back.
                <span className="text-clay">”</span>
              </p>
              <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                <span className="text-foreground">ATN Distribution</span>
                <span className="h-1 w-1 rounded-full bg-rule" />
                <span>As quoted in Businessday Nigeria</span>
              </figcaption>
            </blockquote>
          </div>
        </figure>
      </div>
    </section>
  );
}

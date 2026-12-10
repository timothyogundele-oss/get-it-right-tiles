import { homeImageAssets } from "@/lib/assets";

export function Hero() {
  return (
    <section className="relative isolate min-h-[92vh] w-full overflow-hidden bg-ink text-ink-foreground">
      <img
        src={homeImageAssets.hero.src}
        srcSet={`${homeImageAssets.hero.mobileSrc} 960w, ${homeImageAssets.hero.src} 1920w`}
        sizes="100vw"
        alt={homeImageAssets.hero.alt}
        width={1920}
        height={1080}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.55]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/85" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-ink-foreground/20" />

      <div className="relative z-10 max-frame container-edge flex min-h-[92vh] flex-col justify-end pb-20 pt-40">
        <p className="eyebrow !text-ink-foreground/70">
          CDK INTEGRATED INDUSTRIES · TRUSTED NAME IN PORCELAIN TILES
        </p>

        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.95] tracking-tight">
          Get It Right.
          <br />
          <span className="italic text-ink-foreground/85">You Can&rsquo;t Afford</span>
          <br />
          to Do It Again.
        </h1>

        <div className="mt-10 grid gap-10 border-t border-ink-foreground/15 pt-8 md:grid-cols-12">
          <p className="text-[15px] leading-relaxed text-ink-foreground/75 md:col-span-5">
            Specification-grade porcelain, manufactured in Nigeria to EN&nbsp;14411 / ISO&nbsp;13006.
            Built for the projects you will be judged on a decade from now.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 bg-ink-foreground px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-clay hover:text-clay-foreground"
            >
              See Reference Projects
              <span aria-hidden>→</span>
            </a>
            <a
              href="#audience"
              className="inline-flex items-center gap-3 border border-ink-foreground/40 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-foreground transition-colors hover:border-ink-foreground"
            >
              Request Datasheet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

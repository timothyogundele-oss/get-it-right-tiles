import { ImageSlot } from "@/components/site/ImageSlot";

export function Heritage() {
  return (
    <section id="heritage" className="bg-background py-28">
      <div className="max-frame container-edge grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">06 — Heritage</p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)]">
            Backed by half a century of building Nigeria.
          </h2>
        </div>
        <div className="space-y-6 text-[15px] leading-relaxed text-foreground/80 md:col-span-6 md:col-start-7">
          <p>
            CDK Integrated Industries is part of the Chagoury Group — the institutional
            builder behind Eko Atlantic, the Eko Hotel, and five decades of Nigeria&rsquo;s
            most consequential infrastructure.
          </p>
          <p>
            That lineage is not décor. It is the reason a CDK warranty means something,
            the reason our supply runs hold across calendar years, and the reason we
            specify to the standards European mills specify to. Our address has not
            changed. Our standard has not slipped.
          </p>
          <div className="mt-10 flex flex-wrap gap-8 border-t border-border pt-8 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
            <span>Chagoury Group</span>
            <span>·</span>
            <span>Est. 1971 · Lagos</span>
            <span>·</span>
            <span>CDK · 2008</span>
          </div>
        </div>
        <ImageSlot slot="home.heritage" className="mt-8 md:col-span-12" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-ink-foreground">
      <div className="max-frame container-edge py-24">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow !text-ink-foreground/60">Specify CDK</p>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
              Begin the
              <br />
              specification.
            </h2>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-foreground/70">
              Tell us the project, the audience, and the timeline. A CDK specialist
              responds within one business day with samples, datasheets, and the right
              distributor for your location.
            </p>
          </div>

          <div className="grid gap-10 text-[14px] leading-relaxed md:col-span-6 md:grid-cols-2">
            <div>
              <p className="eyebrow !text-ink-foreground/60">Head Office</p>
              <address className="mt-4 not-italic text-ink-foreground/85">
                CDK Integrated Industries Ltd.
                <br />
                Plot 1684, Sanusi Fafunwa Street
                <br />
                Victoria Island, Lagos
                <br />
                Nigeria
              </address>
            </div>
            <div>
              <p className="eyebrow !text-ink-foreground/60">Direct</p>
              <ul className="mt-4 space-y-1.5 text-ink-foreground/85">
                <li>
                  <a href="tel:+2348000000000" className="hover:text-ink-foreground">+234 (0) 800 000 0000</a>
                </li>
                <li>
                  <a href="mailto:specify@cdkintegrated.com" className="hover:text-ink-foreground">
                    specify@cdkintegrated.com
                  </a>
                </li>
                <li>
                  <a href="mailto:trade@cdkintegrated.com" className="hover:text-ink-foreground">
                    trade@cdkintegrated.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ink-foreground/15 pt-8 text-[11px] uppercase tracking-[0.16em] text-ink-foreground/55 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} CDK Integrated Industries · A Chagoury Group Company</span>
          <div className="flex flex-wrap gap-6">
            <span>SON</span>
            <span>MAN</span>
            <span>NEPC</span>
            <span>EN 14411 / ISO 13006</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

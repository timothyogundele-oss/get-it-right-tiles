import { CONTACT } from "@/data/collections";
import { getDefault } from "@/content/registry";

const MAP_EMBED_SRC = "";

function isAllowedMapUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (
      (url.hostname === "www.google.com" && url.pathname.startsWith("/maps")) ||
      (url.hostname === "www.openstreetmap.org" && url.pathname === "/export/embed.html")
    );
  } catch {
    return false;
  }
}

function registryText(key: string, fallback: string) {
  const value = getDefault(key);
  return typeof value === "string" ? value : fallback;
}

export function ContactMap() {
  const address = CONTACT.addressLines.join(", ");
  const fallbackSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const configuredSrc = MAP_EMBED_SRC.trim() || registryText("contact.map.embed_url", fallbackSrc);
  if (!isAllowedMapUrl(configuredSrc)) return null;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  const openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="mt-8" aria-labelledby="contact-map-title">
      <h2 id="contact-map-title" className="eyebrow mb-3">{registryText("contact.map.title", "Find us")}</h2>
      <div className="overflow-hidden rounded-sm border border-border">
        <div className="relative aspect-[4/3] md:aspect-[16/9]">
          <iframe
            src={configuredSrc}
            title={registryText("contact.map.title", "Find us")}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
          {registryText("contact.map.directions", "Get directions")}
        </a>
        <a href={openUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
          {registryText("contact.map.open", "Open in Google Maps")}
        </a>
      </div>
    </section>
  );
}

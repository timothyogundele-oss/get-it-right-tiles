import { imageSlotAssets, type ImageSlotKey } from "@/lib/assets";

export function ImageSlot({
  slot,
  className = "",
  ratio = "4 / 3",
  objectPosition = "center",
}: {
  slot: ImageSlotKey;
  className?: string;
  ratio?: string;
  objectPosition?: string;
}) {
  const asset = imageSlotAssets[slot];

  if (!asset.src) {
    return (
      <div
        role="img"
        aria-label={asset.label}
        style={{ aspectRatio: ratio }}
        className={`flex items-center justify-center border border-dashed border-border bg-muted px-4 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground ${className}`}
      >
        {asset.label}
      </div>
    );
  }

  return (
    <figure style={{ aspectRatio: ratio }} className={`relative overflow-hidden ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        width={800}
        height={600}
        loading="lazy"
        style={{ objectPosition }}
        className="h-full w-full object-cover"
      />
    </figure>
  );
}

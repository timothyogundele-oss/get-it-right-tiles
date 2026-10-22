import { Image as ImageIcon } from "lucide-react";

/**
 * Labelled image placeholder — used only where the layout calls for an image
 * that has not been supplied yet. Never used to replace an existing image.
 */
export function ImagePlaceholder({
  label,
  ratio = "4 / 3",
  className = "",
}: {
  /** short identifier, e.g. "collection banner" */
  label?: string;
  /** CSS aspect-ratio value, e.g. "16 / 9" */
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label ? `Insert image here — ${label}` : "Insert image here"}
      style={{ aspectRatio: ratio }}
      className={`flex flex-col items-center justify-center gap-2 border border-border bg-muted text-muted-foreground ${className}`}
    >
      <ImageIcon aria-hidden strokeWidth={1.5} className="h-6 w-6 opacity-60" />
      <p className="px-4 text-center text-[11px] font-medium uppercase tracking-[0.16em]">
        Insert image here
      </p>
      {label && (
        <p className="px-4 text-center text-[10px] uppercase tracking-[0.14em] opacity-70">
          {label}
        </p>
      )}
    </div>
  );
}

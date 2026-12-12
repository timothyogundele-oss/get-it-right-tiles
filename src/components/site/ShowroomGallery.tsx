import { useEffect, useRef, useState } from "react";
import type { ShowroomImage } from "@/data/showrooms";

export function ShowroomGallery({
  showroomName,
  images,
  buttonLabel = "View showroom interior",
  showCover = true,
}: {
  showroomName: string;
  images: ShowroomImage[];
  buttonLabel?: string;
  showCover?: boolean;
}) {
  const enabledImages = images.filter((image) => image.enabled);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const currentImage = enabledImages[activeIndex];

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % enabledImages.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + enabledImages.length) % enabledImages.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabledImages.length, open]);

  function closeGallery() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  if (enabledImages.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center border border-dashed border-border bg-muted px-4 text-center text-xs uppercase tracking-[0.14em] text-muted-foreground">
        Photos coming soon
      </div>
    );
  }

  return (
    <>
      {showCover && <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setActiveIndex(0);
          setOpen(true);
        }}
        aria-label={`Open ${showroomName} photo gallery`}
        className="block w-full overflow-hidden bg-muted"
      >
        <img
          src={enabledImages[0].thumb}
          alt={enabledImages[0].alt}
          width={400}
          height={225}
          loading="eager"
          style={{ objectPosition: enabledImages[0].position ?? "center" }}
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 hover:scale-[1.02] motion-reduce:transition-none"
        />
      </button>}
      <button
        ref={showCover ? undefined : triggerRef}
        type="button"
        onClick={() => {
          setActiveIndex(0);
          setOpen(true);
        }}
        className="mt-4 inline-flex border-b border-foreground pb-1 text-sm font-medium"
      >
        {buttonLabel}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`${showroomName} gallery`}
        onCancel={(event) => {
          event.preventDefault();
          closeGallery();
        }}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeGallery();
        }}
        className="showroom-gallery m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-black/90 p-0 text-white backdrop:bg-black/85"
      >
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            .showroom-gallery[open] { animation: showroom-gallery-fade 180ms ease-out both; }
            .showroom-gallery[open]::backdrop { animation: showroom-gallery-backdrop 180ms ease-out both; }
          }
          @keyframes showroom-gallery-fade { from { opacity: 0; } to { opacity: 1; } }
          @keyframes showroom-gallery-backdrop { from { opacity: 0; } to { opacity: 1; } }
        `}</style>
        <div className="flex h-full min-h-0 flex-col">
          <header className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8">
            <p className="truncate text-sm font-medium sm:text-base">{showroomName}</p>
            <button
              type="button"
              onClick={closeGallery}
              className="shrink-0 border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.14em] hover:border-white"
              aria-label="Close gallery"
            >
              Close <span aria-hidden>×</span>
            </button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 sm:px-8">
            <div className="flex w-full items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((index) => (index - 1 + enabledImages.length) % enabledImages.length)}
                className="shrink-0 border border-white/30 px-3 py-2 text-lg hover:border-white sm:px-5"
                aria-label="Previous image"
              >
                ‹
              </button>
              <div
                className="flex min-h-0 flex-1 items-center justify-center"
                onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
                onTouchEnd={(event) => {
                  if (touchStartX.current === null) return;
                  const delta = event.changedTouches[0]?.clientX ?? touchStartX.current;
                  const distance = delta - touchStartX.current;
                  if (Math.abs(distance) > 40) {
                    setActiveIndex((index) => (index + (distance < 0 ? 1 : -1) + enabledImages.length) % enabledImages.length);
                  }
                  touchStartX.current = null;
                }}
              >
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  width={currentImage.width ?? 1600}
                  height={currentImage.height ?? 900}
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                  className="max-h-[calc(100dvh-220px)] max-w-full select-none object-contain"
                  draggable={false}
                />
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex((index) => (index + 1) % enabledImages.length)}
                className="shrink-0 border border-white/30 px-3 py-2 text-lg hover:border-white sm:px-5"
                aria-label="Next image"
              >
                ›
              </button>
            </div>

            <div className="mt-3 flex w-full items-center justify-between gap-4 text-xs text-white/75 sm:text-sm">
              <p className="truncate">{currentImage.caption}</p>
              <p className="shrink-0 tabular-nums">{activeIndex + 1} / {enabledImages.length}</p>
            </div>
          </div>

          <nav aria-label="Gallery thumbnails" className="flex gap-2 overflow-x-auto px-4 py-4 sm:justify-center sm:px-8">
            {enabledImages.map((image, index) => (
              <button
                key={image.key}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}: ${image.caption}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`shrink-0 overflow-hidden border-2 ${index === activeIndex ? "border-white" : "border-transparent opacity-65 hover:opacity-100"}`}
              >
                <img
                  src={image.thumb}
                  alt=""
                  width={96}
                  height={54}
                  loading="lazy"
                  className="h-[54px] w-24 object-cover"
                />
              </button>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}

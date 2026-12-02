import { useEffect, useRef, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProductImage } from "../data/products";

/** The site's secondary button (HUD outline), square. */
const BTN = "btn btn-outline hud hud-sm hud-link p-2.5";

/**
 * Full-screen photo viewer for a product gallery. Shows each photo's
 * `full` (hi-res) file when it has one, else the page-size `src`.
 *
 * A native modal `<dialog>`: it sits in the top layer (above the sticky
 * header), keeps focus inside, and makes the page behind inert. Closes on
 * Escape, the close button or a click outside the photo; arrow keys and
 * the side buttons step through the gallery. `index` belongs to the
 * caller, so the gallery stays on the last photo viewed.
 */
export function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: ProductImage[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const image = images[index];
  const step = (delta: number) => onIndex((index + delta + count) % count);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    // The dialog unmounts rather than close()s, so restore focus by hand.
    const opener = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
      opener?.focus();
    };
  }, []);

  // Fetch the neighbors' hi-res files, so stepping doesn't wait on them.
  useEffect(() => {
    if (count < 2) return;
    for (const i of [index + 1, index - 1 + count]) {
      const img = images[i % count];
      new Image().src = img.full ?? img.src;
    }
  }, [images, index, count]);

  const closeOnBackdrop = (event: MouseEvent) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Product photos"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none border-0 bg-ink/95 p-0 text-haze backdrop-blur backdrop:bg-transparent"
    >
      <div onClick={closeOnBackdrop} className="flex size-full flex-col gap-3 p-3 sm:p-6">
        <div className="flex shrink-0 items-center justify-between">
          <p aria-live="polite" className="font-mono text-xs tracking-[0.2em] text-cyan uppercase">
            {`// Photo ${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
          </p>
          <button type="button" onClick={onClose} className={BTN} autoFocus>
            <X aria-hidden className="size-5" />
            <span className="sr-only">Close photo</span>
          </button>
        </div>

        <div onClick={closeOnBackdrop} className="relative flex min-h-0 flex-1 items-center justify-center">
          <img
            key={image.src}
            src={image.full ?? image.src}
            alt={image.alt}
            className="max-h-full max-w-full border border-line object-contain"
          />
          {count > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} className={`${BTN} absolute left-0`}>
                <ChevronLeft aria-hidden className="size-6" />
                <span className="sr-only">Previous photo</span>
              </button>
              <button type="button" onClick={() => step(1)} className={`${BTN} absolute right-0`}>
                <ChevronRight aria-hidden className="size-6" />
                <span className="sr-only">Next photo</span>
              </button>
            </>
          )}
        </div>

        <p aria-hidden className="mx-auto max-w-3xl shrink-0 text-center text-sm">
          {image.alt}
        </p>
      </div>
    </dialog>
  );
}

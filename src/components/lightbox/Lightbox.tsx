"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { site } from "@/data/site";

interface LightboxProps {
  items: GalleryItem[];
  /** Which picture is open, or null when the viewer is closed. */
  index: number | null;
  onClose: () => void;
  onGoTo: (index: number) => void;
}

/**
 * The picture viewer. It is the browser's own dialog, so while it is open the
 * page behind it cannot be reached, and closing it returns to the picture that
 * was chosen.
 *
 * Keyboard: Escape closes. Left and Right arrows step through the pictures.
 * Home goes to the first and End to the last. Tab moves between the buttons.
 */
export default function Lightbox({ items, index, onClose, onGoTo }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const item = index === null ? null : items[index];
  const many = items.length > 1;
  const count =
    many && index !== null
      ? site.ui.pictureCount.replace("{n}", String(index + 1)).replace("{total}", String(items.length))
      : "";

  const step = (delta: number) => {
    if (index === null) return;
    onGoTo((index + delta + items.length) % items.length);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!many) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      onGoTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onGoTo(items.length - 1);
    }
  };

  /* A click on the dark ground around the picture closes the viewer. */
  const onGroundClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={item ? item.title : undefined}
      onClose={onClose}
      onKeyDown={onKeyDown}
    >
      {item ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-6">
            <p className="text-sm" aria-live="polite">
              {count}
            </p>
            <button type="button" onClick={onClose} aria-label={site.ui.closePicture} className="lightbox-button">
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 py-4 sm:gap-4 sm:px-6" onClick={onGroundClick}>
            {many ? (
              <button type="button" onClick={() => step(-1)} aria-label={site.ui.previousPicture} className="lightbox-button shrink-0">
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
            ) : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="max-h-full min-w-0 max-w-full rounded-sm object-contain"
            />
            {many ? (
              <button type="button" onClick={() => step(1)} aria-label={site.ui.nextPicture} className="lightbox-button shrink-0">
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            ) : null}
          </div>

          <div className="mx-auto min-h-24 max-w-[60ch] px-6 pb-6 text-center">
            <p className="font-display text-xl">{item.title}</p>
            {item.caption ? <p className="mt-1 text-sm opacity-80">{item.caption}</p> : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

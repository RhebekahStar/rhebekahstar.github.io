"use client";

import { useCallback, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { site } from "@/data/site";
import Lightbox from "@/components/lightbox/Lightbox";

interface GalleryGridProps {
  items: GalleryItem[];
}

/**
 * A grid of pictures. Choosing one opens it large in the picture viewer, which
 * can be driven from the keyboard (see Lightbox.tsx).
 */
export default function GalleryGrid({ items }: GalleryGridProps) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const goTo = useCallback((next: number) => setIndex(next), []);

  if (items.length === 0) return null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${site.ui.openPicture}: ${item.title}`}
              className="group block w-full cursor-pointer overflow-hidden rounded-sm bg-surface"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover group-hover:opacity-90"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={index} onClose={close} onGoTo={goTo} />
    </>
  );
}

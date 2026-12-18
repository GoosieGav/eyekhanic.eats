"use client";

import Image from "next/image";
import { Photo } from "@/components/photo";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Maximize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { photos } from "@/lib/photos";
import { Modal } from "@/components/ui";

const captions: Record<string, string> = {
  feast: "A little of everything",
  sweet: "Gulab jamun",
  kitchen: "A pan of spiced chicken",
  chai: "Chai in clay cups",
  gathering: "Pass the plate",
  hero: "A bite to share",
  supper: "Curry, rice and warm bread",
  pottery: "At the wheel",
};

interface Collection {
  slug: string;
  title: string;
  images: string[];
}

export default function Album({ collections }: { collections: Collection[] }) {
  const [selected, select] = useState("");
  const [index, setIndex] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const active = collections.find((c) => c.slug === selected);
  const images = active?.images ?? Object.keys(captions);
  const current = images[index ?? 0];
  const move = useCallback(
    (step: number) => {
      setIndex((i) =>
        i === null ? null : (i + step + images.length) % images.length,
      );
    },
    [images.length],
  );
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, move]);

  return (
    <>
      <div className="album-tools">
        <select
          aria-label="Filter photos by gathering"
          value={selected}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">All photographs</option>
          {collections.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
        <span aria-live="polite">{images.length} photos</span>
        <Link href={active ? `/events/${active.slug}` : "#archive"}>
          {active ? "Event details" : "Past gatherings"}{" "}
          <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <div className="album-grid">
        {images.map((key, i) => (
          <figure key={key}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View photo — ${captions[key]}`}
              onClick={() => setIndex(i)}
            >
              <Photo
                name={key}
                priority={i === 0}
                sizes="(max-width: 640px) 88vw, (max-width: 1600px) 53vw, 812px"
              />
              <Maximize2 size={18} aria-hidden />
            </button>
            <figcaption>{captions[key]}</figcaption>
          </figure>
        ))}
      </div>
      <Modal
        className="album-viewer"
        title="Illustrative photography"
        open={open}
        onClose={() => setIndex(null)}
      >
        <div
          className="album-image"
          onTouchStart={({ touches }) => {
            start.current =
              touches.length === 1
                ? { x: touches[0].clientX, y: touches[0].clientY }
                : null;
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!start.current) return;
            const dx = changedTouches[0].clientX - start.current.x;
            const dy = changedTouches[0].clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > 1.4 * Math.abs(dy))
              move(dx < 0 ? 1 : -1);
          }}
        >
          <Image
            key={current}
            src={`/images/${current}.webp`}
            alt={photos[current].alt}
            fill
            sizes="100vw"
            loading="eager"
            draggable={false}
          />
        </div>
        <div className="album-controls">
          <button
            type="button"
            className="icon"
            onClick={() => move(-1)}
            aria-label="Previous photo"
          >
            <ArrowLeft aria-hidden />
          </button>
          <div aria-live="polite" aria-atomic>
            <span>
              {(index ?? 0) + 1} / {images.length}
            </span>
            <strong>{captions[current]}</strong>
            <a
              href={photos[current].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {photos[current].credit} on Unsplash
            </a>
          </div>
          <button
            type="button"
            className="icon"
            onClick={() => move(1)}
            aria-label="Next photo"
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
      </Modal>
    </>
  );
}

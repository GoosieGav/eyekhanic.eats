"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Art } from "./art";
const moments = [
  {
    id: "friends",
    alt: "A group of friends laughing over a game of Ludo",
    label: "Game night",
    title: "Who taught you to play Ludo?",
    copy: "Ask around the table and you’ll hear a different set of rules from almost every family. We agree on a few before the first roll, then swap players between rounds.",
    url: "/gatherings/ludo-club",
    link: "Join a game",
  },
  {
    id: "blocks",
    alt: "An artisan lifting a wooden printing block from cotton",
    label: "Printmaking",
    title: "How does a pattern begin?",
    copy: "Start with one carved block. Press it onto cotton, turn it, then try it again beside the first print. By the end of the afternoon you’ll have a design of your own.",
    url: "/gatherings/block-printing",
    link: "Explore the workshop",
  },
  {
    id: "tabla",
    alt: "Hands playing a pair of tabla drums",
    label: "Live music",
    title: "What does a poem sound like?",
    copy: "At a ghazal gathering, a singer can return to the same line several times. Listen for how the phrasing changes with each pass, and how the tabla player answers.",
    url: "/gatherings/mehfil",
    link: "Find a music night",
  },
  {
    id: "lakeside",
    alt: "Friends together beside the Chicago skyline",
    label: "Around Chicago",
    title: "Where should we meet next?",
    copy: "Every gathering starts with someone suggesting a place, a tradition or a way to spend an afternoon. If you have a spot in mind, we’d love to hear about it.",
    url: "/our-story",
    link: "Meet the collective",
  },
];
export function Album() {
  const [i, choose] = useState(0);
  const current = moments[i];
  return (
    <section id="inside" className="album" aria-label="Inside the collective">
      <div className="wrap albumGrid">
        <div className="albumCopy" aria-live="polite" aria-atomic="true">
          <div className="eyebrow">{current.label}</div>
          <h2>{current.title}</h2>
          <p>{current.copy}</p>
          <Link className="textlink" href={current.url}>
            {current.link}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="frame">
          <div className="print">
            <Art
              id={current.id}
              alt={current.alt}
              sizes="(max-width:800px) 90vw, 610px"
            />
          </div>
        </div>
        <div className="albumControls">
          <button
            className="icon"
            aria-label="Previous story"
            onClick={() => choose((i + moments.length - 1) % moments.length)}
          >
            <ArrowLeft size={19} />
          </button>
          <span>{String(i + 1).padStart(2, "0")} / 04</span>
          <button
            className="icon"
            aria-label="Next story"
            onClick={() => choose((i + 1) % moments.length)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}

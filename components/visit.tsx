"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Star } from "./art";
import { instagram } from "@/lib/content";
const notes = [
  [
    "Can I come on my own?",
    "Yes. Tell us it’s your first time when you arrive and we’ll introduce you to someone or help you find a table.",
  ],
  [
    "What if I’ve never tried this before?",
    "We start Ludo Club with a practice round. At the printing circle, you can try a few patterns on scrap fabric before working on your own piece.",
  ],
  [
    "What should I bring?",
    "We’ll supply the boards and dice at Ludo Club, and the ink and cotton at the workshop. Check your gathering’s page before you head over.",
  ],
  [
    "Where do you meet?",
    "We gather in different neighborhoods around Chicago. Each listing shows the neighborhood and local time. These preview dates are examples, so there’s no venue to travel to yet.",
  ],
  [
    "How can I host a gathering with you?",
    <>
      Message <a href={instagram}>@eyekhanic.co on Instagram</a>. Tell us what
      you’d like to share, where you’d like to meet and how many people you have
      room for.
    </>,
  ],
] as const;
export function Visit() {
  const [open, toggle] = useState<number | null>(0);
  return (
    <section className="wrap visit">
      <div>
        <Star size={38} />
        <h2>Before your first gathering</h2>
      </div>
      <div>
        {notes.map(([q, a], i) => (
          <div className="question" key={q}>
            <h3>
              <button
                onClick={() => toggle(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={"answer-" + i}
              >
                {q}
                <Plus size={22} />
              </button>
            </h3>
            <p id={"answer-" + i} hidden={open !== i}>
              {a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

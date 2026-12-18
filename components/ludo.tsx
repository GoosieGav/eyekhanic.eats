"use client";
import { useState } from "react";
import { Dices } from "lucide-react";
import { categories } from "@/lib/seed";
import type { Guest } from "@/lib/types";
const colors = ["#ae3427", "#215a48", "#345991", "#f19725"];
const path = [
  [1, 6],
  [2, 6],
  [3, 6],
  [4, 6],
  [5, 6],
  [6, 5],
  [6, 4],
  [6, 3],
  [6, 2],
  [6, 1],
  [6, 0],
  [7, 0],
  [8, 0],
  [8, 1],
  [8, 2],
  [8, 3],
  [8, 4],
  [8, 5],
  [9, 6],
  [10, 6],
  [11, 6],
  [12, 6],
  [13, 6],
  [14, 6],
  [14, 7],
  [14, 8],
  [13, 8],
  [12, 8],
  [11, 8],
  [10, 8],
  [9, 8],
  [8, 9],
  [8, 10],
  [8, 11],
  [8, 12],
  [8, 13],
  [8, 14],
  [7, 14],
  [6, 14],
  [6, 13],
  [6, 12],
  [6, 11],
  [6, 10],
  [6, 9],
  [5, 8],
  [4, 8],
  [3, 8],
  [2, 8],
  [1, 8],
  [0, 8],
  [0, 7],
  [0, 6],
];
export function GameBoard({ pos = 0 }: { pos?: number }) {
  return (
    <svg
      viewBox="-5 -5 310 310"
      role="img"
      aria-label="Illustrated Ludo board with four colored homes"
    >
      <rect
        x="-4"
        y="-4"
        width="308"
        height="308"
        rx="6"
        fill="var(--cream)"
        stroke="var(--wine)"
        strokeWidth="1.5"
      />
      {colors.map((color, i) => (
        <g
          key={color}
          transform={"rotate(" + 90 * i + " 150 150)"}
          fill={color}
        >
          <rect width="120" height="120" rx="4" />
          <rect
            x="18"
            y="18"
            width="84"
            height="84"
            rx="42"
            fill="var(--cream)"
          />
          {[
            [44, 44],
            [76, 44],
            [44, 76],
            [76, 76],
          ].map(([x, y], j) => (
            <g key={j}>
              <circle cx={x} cy={y} r="12" fill="none" stroke={color} />
              {(i !== 0 || j !== 3) && <circle cx={x} cy={y} r="9" />}
            </g>
          ))}
          {Array.from({ length: 18 }, (_, j) => (
            <rect
              key={j}
              x={(j % 6) * 20}
              y={120 + Math.floor(j / 6) * 20}
              width="20"
              height="20"
              fill={j === 1 || (j > 6 && j < 12) ? color : "var(--cream)"}
              stroke="var(--wine)"
              strokeWidth=".65"
            />
          ))}
          <path d="M120 120L150 150 120 180Z" />
          <path d="M68 170h5m-2.5-3v6" stroke="var(--wine)" strokeWidth="2" />
        </g>
      ))}
      <g
        style={{
          transform:
            "translate(" +
            (path[pos][0] * 20 + 10) +
            "px," +
            (path[pos][1] * 20 + 10) +
            "px)",
          transition: "transform .35s var(--ease)",
        }}
        fill="#e44834"
        stroke="var(--wine)"
        strokeWidth="1.5"
      >
        <ellipse cy="3" rx="11" ry="5" />
        <path d="M-9 2Q-3-4-5-13H5Q3-4 9 2Q1 6-9 2Z" />
        <circle cy="-14" r="8" />
        <circle cx="-2" cy="-17" r="2" fill="white" stroke="none" />
      </g>
    </svg>
  );
}
export function Ludo() {
  const [{ roll, pos }, move] = useState({ roll: 0, pos: 0 });
  return (
    <div className="ludo">
      <GameBoard pos={pos} />
      <button
        className="btn"
        onClick={() => {
          const n = 1 + Math.floor(Math.random() * 6);
          move({ roll: n, pos: (pos + n) % 52 });
        }}
      >
        <Dices key={pos} />
        Roll the dice
      </button>
      <span aria-live="polite">
        {roll ? "You rolled " + roll + "!" : "Try a practice roll"}
      </span>
    </div>
  );
}
export function Board({ guests }: { guests: Guest[] }) {
  const list = guests.filter((g) => g.status === "confirmed");
  const total = list.reduce((a, g) => a + g.quantity, 0);
  const pledges = list.filter((g) => g.contribution).length;
  const count = list.filter((g) => g.dish).length;
  const needed = categories
    .slice(0, -1)
    .filter((c) => list.filter((g) => g.category === c).length < 2);
  return (
    <section className="potluck" id="potluck">
      <h2>Potluck board</h2>
      <p className="lead">
        {total} {total === 1 ? "guest" : "guests"} · {count}{" "}
        {count === 1 ? "dish" : "dishes"} · {pledges}{" "}
        {pledges === 1 ? "pledge" : "pledges"}
      </p>
      <p>
        {needed.length
          ? "We could use more " +
            new Intl.ListFormat("en").format(needed).toLowerCase() +
            "."
          : "Every main category has at least two dishes."}{" "}
        Aim for two dishes per category.
      </p>
      <div>
        {categories.map((c) => {
          const items = list.filter((g) => g.category === c && g.dish);
          return (
            <section key={c}>
              <h3>
                {c} <small>{items.length}</small>
              </h3>
              <progress
                value={Math.min(items.length, 2)}
                max={2}
                aria-label={c}
              />
              {items.map((g) => (
                <p key={g.id}>
                  {g.dish}
                  {g.dishNotes && <small> · {g.dishNotes}</small>}
                </p>
              ))}
              {!items.length && <p>Open for a dish</p>}
            </section>
          );
        })}
      </div>
    </section>
  );
}

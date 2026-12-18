"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  List,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Search,
} from "lucide-react";
import { useDemo } from "@/lib/store";
import { useEvents } from "@/lib/use-events";
import { day, past, date, seats, time } from "@/lib/events";
import type { Gathering } from "@/lib/types";
import { Save } from "@/components/actions";
import { GameBoard } from "@/components/ludo";
import { Photo } from "@/components/photo";
function Month({ initial, events }: { initial: string; events: Gathering[] }) {
  const [value, change] = useState(initial);
  const [year, m] = value.split("-").map(Number);
  const first = new Date(Date.UTC(year, m - 1, 1)),
    days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const shift = (n: number) =>
    change(new Date(Date.UTC(year, m - 1 + n, 1)).toISOString().slice(0, 7));
  const matches = events.filter((e) => day(e.start).startsWith(value));
  return (
    <section className="month">
      <div className="row">
        <button
          className="icon"
          aria-label="Previous month"
          onClick={() => shift(-1)}
        >
          <ChevronLeft />
        </button>
        <h2 aria-live="polite">
          {first.toLocaleString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </h2>
        <button
          className="icon"
          aria-label="Next month"
          onClick={() => shift(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="grid-days">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <strong key={d}>{d}</strong>
        ))}
        {Array.from({ length: days }, (_, i) => {
          const items = matches.filter(
            (e) => Number(day(e.start).slice(-2)) === i + 1,
          );
          return (
            <div
              key={i}
              style={{
                gridColumnStart: i === 0 ? first.getUTCDay() + 1 : undefined,
              }}
            >
              {i + 1}
              {items.map((e) => (
                <Link
                  href={"/events/" + e.id}
                  key={e.id}
                  aria-label={e.title + " " + date(e.start)}
                >
                  <span>
                    {e.title}
                    {!e.source && " (demo)"}
                  </span>
                </Link>
              ))}
            </div>
          );
        })}
      </div>
      {matches.length ? (
        matches.map((e) => (
          <Link key={e.id} className="row month-event" href={"/events/" + e.id}>
            {date(e.start)} · {e.title}
            {!e.source && " (demo)"} <ArrowRight size={18} />
          </Link>
        ))
      ) : (
        <p>
          No gatherings this month. Try another month or switch to the list.
        </p>
      )}
    </section>
  );
}
export function Directory() {
  const { events, now } = useEvents(),
    { data } = useDemo(),
    params = useSearchParams();
  const view = params.get("view") || "upcoming";
  const [expanded, expand] = useState(false);
  const [grid, display] = useState(false);
  const [search, term] = useState(""),
    [category, choose] = useState(""),
    [area, where] = useState(""),
    [on, when] = useState("");
  const clear = () => {
    term("");
    choose("");
    where("");
    when("");
  };
  const group = events.filter((e) =>
    view === "saved"
      ? data.saved.includes(e.id)
      : past(e, now) === (view === "past"),
  );
  if (view === "past") group.reverse();
  const results = group.filter(
    (e) =>
      (!area || area === e.area) &&
      (!category || category === e.category) &&
      (!on || day(e.start) === on) &&
      [e.title, e.venue, e.area, e.category, ...e.menu]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  return (
    <>
      <div className="switches">
        <div className="row">
          {["upcoming", "past", "saved"].map((v) => (
            <Link
              href={"/events?view=" + v}
              key={v}
              onClick={clear}
              aria-current={view === v ? "page" : undefined}
            >
              {v[0].toUpperCase() + v.slice(1)}
            </Link>
          ))}
        </div>
        <div className="row">
          <button
            className="icon"
            aria-label="List view"
            aria-pressed={!grid}
            onClick={() => display(false)}
          >
            <List />
          </button>
          <button
            className="icon"
            aria-label="Calendar view"
            aria-pressed={grid}
            onClick={() => display(true)}
          >
            <CalendarDays />
          </button>
        </div>
      </div>
      <button
        className="text-link filter-toggle"
        onClick={() => expand(!expanded)}
        aria-expanded={expanded}
      >
        <Search size={18} />
        {expanded ? "Hide filters" : "Search & filter"}
      </button>
      <div className={"filters" + (expanded ? " expanded" : "")}>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search gatherings…"
            aria-label="Search gatherings"
            value={search}
            onChange={(e) => term(e.target.value)}
          />
        </label>
        <select
          aria-label="Category"
          value={category}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All experiences</option>
          {[...new Set(events.map((e) => e.category))].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
        <select
          aria-label="Location"
          value={area}
          onChange={(e) => where(e.target.value)}
        >
          <option value="">All locations</option>
          {[...new Set(events.map((e) => e.area))].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
        <input
          type="date"
          aria-label="Event date"
          value={on}
          onChange={(e) => when(e.target.value)}
        />
      </div>
      {(area || category || on || search) && (
        <button className="text-link" onClick={clear}>
          Clear filters
        </button>
      )}
      {!now ? (
        <p>Checking dates…</p>
      ) : !results.length ? (
        <div className="empty" role="status">
          <h2>
            {view === "saved" && !group.length
              ? "No saved gatherings yet."
              : "No gatherings found."}
          </h2>
          <p>
            {view === "saved" && !group.length
              ? "Use the bookmark beside a gathering to keep it here."
              : "Try a different date or clear your filters."}
          </p>
          <Link className="btn" href="/events" onClick={clear}>
            Show upcoming gatherings
          </Link>
        </div>
      ) : grid ? (
        <Month
          key={day(results[0].start) + view}
          initial={day(results[0].start).slice(0, 7)}
          events={results}
        />
      ) : (
        results.map((e, index) => (
          <article key={e.id} className="event-row">
            <Link href={"/events/" + e.id}>
              <div className="invite-image">
                {e.id === "ludo-club" && e.image === "gathering" ? (
                  <div className="game-art">
                    <GameBoard />
                  </div>
                ) : (
                  <Photo
                    priority={index === 0}
                    name={e.image}
                    sizes="(max-width:700px) 88vw, 22vw"
                  />
                )}
              </div>
              <div>
                <strong>
                  {date(e.start)} · {time(e)}
                </strong>
                <h2>
                  {e.title} <ArrowRight aria-hidden size={24} />
                </h2>
                <p>
                  {e.venue} · {e.area}
                </p>
                <small>
                  {e.category}
                  {!e.source
                    ? " · Demo" +
                      (past(e, now)
                        ? ""
                        : seats(e, data.guests)
                          ? " · " + seats(e, data.guests) + " seats left"
                          : " · Sold out · Waitlist open")
                    : ""}
                </small>
              </div>
            </Link>
            <Save event={e} />
          </article>
        ))
      )}
    </>
  );
}

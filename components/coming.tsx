"use client";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { useEvents } from "@/lib/use-events";
import { date, past, time } from "@/lib/events";
import { GameBoard } from "@/components/ludo";
import { Photo } from "./photo";
import Link from "next/link";
export function ComingUp() {
  const { events, now } = useEvents();
  const next = events.filter((e) => !past(e, now) && now).slice(0, 2);
  return (
    <section className="wrap section upcoming" id="upcoming">
      <div className="section-title">
        <h2>Upcoming gatherings</h2>
        <Link href="/events" className="text-link">
          View all gatherings <ArrowRight size={18} />
        </Link>
      </div>
      {!now ? (
        <p>Checking dates…</p>
      ) : !next.length ? (
        <p>
          Our next date is still under wraps.{" "}
          <Link href="/events?view=past">Visit the archive</Link>
        </p>
      ) : (
        next.map((e) => (
          <Link className="invite" href={"/events/" + e.id} key={e.id}>
            <div className="invite-image">
              {e.id === "ludo-club" && e.image === "gathering" ? (
                <div className="game-art">
                  <GameBoard />
                </div>
              ) : (
                <Photo name={e.image} sizes="(max-width:700px) 88vw, 26vw" />
              )}
            </div>
            <div>
              <span className="eyeline">
                {e.category}
                {!e.source && " · Demo RSVP"}
              </span>
              <h3>{e.title}</h3>
              <p className="invite-note">{e.description}</p>
              <p>
                <CalendarDays />
                {date(e.start)} · {time(e)}
              </p>
              <p>
                <MapPin />
                {e.venue} · {e.area}
              </p>
            </div>
            <span className="icon">
              <ArrowUpRight />
            </span>
          </Link>
        ))
      )}
    </section>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { useDemo } from "@/lib/store";
import { useEvents } from "@/lib/use-events";
import { date, time, seats, past, historyEvents } from "@/lib/events";
import type { Gathering } from "@/lib/types";
import { Photo } from "@/components/photo";
import { Ludo, Board } from "@/components/ludo";
import { Calendar, Share, Save } from "@/components/actions";
import { Reservation } from "@/components/reservation";
export default function Detail({ slug }: { slug: string }) {
  const [open, toggle] = useState(false);
  const { data, ready } = useDemo();
  const { now, events } = useEvents();
  const e: Gathering | undefined =
    historyEvents.find((e) => e.id === slug) ||
    data.events.find((e) => e.id === slug);
  if (!ready || !now)
    return (
      <p role="status" className="wrap section">
        Opening your invitation…
      </p>
    );
  if (!e)
    return (
      <div className="wrap section">
        <h1 className="page-title">Invitation unavailable</h1>
        <p>This gathering may be a preview from another browser.</p>
        <Link href="/events" className="text-link">
          See all gatherings
        </Link>
      </div>
    );
  const ended = past(e, now),
    guests = data.guests.filter((g) => g.eventId === slug),
    guest = guests.find((g) => !g.seed);
  const remaining = seats(e, guests);
  return (
    <article className="wrap detail">
      <div className="detail-tools">
        <Link href="/events" className="text-link">
          <ArrowLeft size={18} />
          Gatherings
        </Link>
        <div className="row">
          <Share event={e} />
          <Save event={e} />
        </div>
      </div>
      <section className="detail-top">
        <div className="event-intro">
          <span className="eyeline">
            {e.category} ·{" "}
            {e.source
              ? ended
                ? "Archive"
                : "Organizer listing"
              : e.published
                ? "Demo event"
                : "Draft preview"}
          </span>
          <h1 className="page-title">{e.title}</h1>
          <p className="lead">{e.description}</p>
          <div className="facts">
            <p>
              <CalendarDays />
              <span>
                <strong>
                  {date(e.start, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
                <br />
                {time(e)}
              </span>
            </p>
            <p>
              <MapPin />
              <span>
                <strong>{e.venue}</strong>
                <br />
                {e.area}
                {e.source && (
                  <>
                    {" "}
                    ·{" "}
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={
                        "https://www.google.com/maps/search/?api=1&query=" +
                        encodeURIComponent(e.venue + ", " + e.area + ", IL")
                      }
                    >
                      Directions
                    </a>
                  </>
                )}
              </span>
            </p>
          </div>
          {e.source ? (
            <div className="row">
              <a
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                href={e.source}
              >
                {ended ? "Original coverage" : "Check organizer listing"}{" "}
                <ArrowUpRight size={18} />
              </a>
              {!ended && <Calendar event={e} />}
            </div>
          ) : !e.published ? (
            <Link href="/demo/host" className="btn">
              Return to host dashboard
            </Link>
          ) : ended ? (
            <p>This sample gathering has ended.</p>
          ) : (
            <>
              <div className="rsvp-row row">
                <button className="btn" onClick={() => toggle(true)}>
                  {guest
                    ? guest.status === "confirmed"
                      ? "View ticket"
                      : "View waitlist RSVP"
                    : remaining
                      ? "RSVP for demo"
                      : "Join waitlist"}{" "}
                  <ArrowRight size={18} />
                </button>
                <Calendar event={e} />
              </div>
              <small>
                {remaining
                  ? remaining + " of " + e.capacity + " seats left"
                  : "Sold out · Waitlist available"}{" "}
                · Simulation only. No real bookings or payments.
              </small>
              {e.potluck && (
                <p>
                  <a href="#potluck">See the potluck board</a>
                </p>
              )}
              <Reservation
                open={open}
                event={e}
                onClose={() => toggle(false)}
              />
            </>
          )}
        </div>
        {slug === "ludo-club" ? (
          <Ludo />
        ) : (
          <div className="detail-image">
            <Photo priority name={e.image} />
          </div>
        )}
      </section>
      {e.potluck && <Board guests={guests} />}
      <div className="detail-notes">
        {e.menu.length > 0 && (
          <section>
            <h2>{e.potluck ? "From the host" : "On the menu"}</h2>
            {e.menu.map((item, i) => (
              <p key={i}>{item}</p>
            ))}
            <small>
              Check ingredients and dietary needs directly with the host.
            </small>
          </section>
        )}
        {e.agenda && (
          <section>
            <h2>The plan</h2>
            {e.agenda.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </section>
        )}
        {e.collaborator && (
          <section>
            <h2>In collaboration</h2>
            <p>{e.collaborator}</p>
          </section>
        )}
        <section>
          <h2>Good to know</h2>
          <details>
            <summary>How does registration work?</summary>
            <p>
              {e.source
                ? ended
                  ? "This listing is part of the archive."
                  : "Check the organizer’s listing for the latest availability and registration details."
                : "This is a local demo. Use fictional details. You can return to this page in the same browser to change or cancel your RSVP."}
            </p>
          </details>
          {e.potluck && (
            <details>
              <summary>What should I bring?</summary>
              <p>
                Choose a dish on the board or make a sample $15 pledge. The
                board updates when your party is confirmed.
              </p>
            </details>
          )}
          <Link className="text-link" href="/faq">
            More questions <ArrowRight size={18} />
          </Link>
        </section>
      </div>
      <div className="archive-links">
        <h3>More gatherings</h3>
        {events
          .filter((i) => i.id !== slug && !past(i, now))
          .slice(0, 3)
          .map((i) => (
            <Link key={i.id} href={"/events/" + i.id}>
              {i.title}
              {!i.source && " (demo)"} <ArrowUpRight size={18} />
            </Link>
          ))}
        <Link href="/events?view=past">
          Browse archive <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}

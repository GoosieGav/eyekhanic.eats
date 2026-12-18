"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { date as displayDate, past } from "@/lib/events";
import { ArrowUpRight, Copy, Pencil, Plus, RotateCcw } from "lucide-react";
import { useDemo } from "@/lib/store";
import type { Gathering } from "@/lib/types";
import { Modal } from "@/components/ui";
import { Guestbook } from "./guestbook";
import { EventEditor, type EditorState } from "./editor";
import { attendance } from "./records";
import "./host.css";

const sections = ["Gatherings", "Inbox", "Newsletter"] as const;
type Section = (typeof sections)[number];

function date(event: Gathering, full = false) {
  return displayDate(event.start, {
    month: "short",
    day: "numeric",
    ...(full
      ? {
          year: "numeric",
          hour: "numeric",
          minute: "numeric",
          timeZoneName: "short",
        }
      : {}),
  });
}
function blank(): Gathering {
  return {
    id: "gathering-" + crypto.randomUUID(),
    title: "",
    venue: "",
    area: "",
    description: "",
    category: "Supper club",
    start: "",
    capacity: 20,
    menu: [],
    image: "hero",
    published: false,
  };
}

function Inbox() {
  const { data, update } = useDemo();
  return (
    <section className="host-community">
      <h2>Inquiries</h2>
      <p>Messages submitted through the demo contact form appear here.</p>
      {!data.inquiries.length && <p>No inquiries yet.</p>}
      {data.inquiries.map((i) => (
        <article key={i.id}>
          <div className="host-strip">
            <h3>
              {i.type}
              {!i.read && <small> · New</small>}
            </h3>
            <button
              className="host-link"
              onClick={() =>
                update((d) => ({
                  ...d,
                  inquiries: d.inquiries.map((item) =>
                    item.id === i.id ? { ...item, read: !item.read } : item,
                  ),
                }))
              }
            >
              Mark {i.read ? "unread" : "as read"}
            </button>
          </div>
          <p>
            <strong>
              {[i.name, i.organization, i.email].filter(Boolean).join(" · ")}
            </strong>
          </p>
          <p>
            {[i.date, i.location, i.attendance && i.attendance + " guests"]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p>{i.message}</p>
        </article>
      ))}
    </section>
  );
}

function Newsletter() {
  const { data, update } = useDemo();
  const [remove, select] = useState("");
  return (
    <section className="host-community">
      <h2>Newsletter</h2>
      <p>{data.subscribers.length} demo subscribers. No emails will be sent.</p>
      {data.subscribers.map((email) => (
        <div className="host-subscriber host-strip" key={email}>
          <span>{email}</span>
          <button
            className="host-link"
            aria-label={"Remove " + email}
            onClick={() => select(email)}
          >
            Remove
          </button>
        </div>
      ))}
      <Modal
        title="Remove subscriber?"
        open={!!remove}
        onClose={() => select("")}
      >
        <div className="host-form">
          <p>This will remove {remove} from the demo list.</p>
          <button
            className="btn"
            onClick={() => {
              update((d) => ({
                ...d,
                subscribers: d.subscribers.filter((s) => s !== remove),
              }));
              select("");
            }}
          >
            Remove subscriber
          </button>
        </div>
      </Modal>
    </section>
  );
}

function EventPicker({
  event,
  choose,
}: {
  event: Gathering;
  choose: (id: string) => void;
}) {
  const { data } = useDemo();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);
  const sorted = [...data.events].sort(
    (a, b) => Date.parse(a.start) - Date.parse(b.start),
  );
  const status = (item: Gathering) =>
    !item.published ? "Draft" : past(item, now) ? "Past" : "Upcoming";
  return (
    <aside className="host-picker">
      <h2>Gatherings</h2>
      <p className="host-note">
        {data.guests.length} total RSVPs · {attendance(data.guests).booked}{" "}
        confirmed guests
      </p>
      <select
        name="gathering"
        aria-label="Select gathering"
        value={event.id}
        onChange={(e) => choose(e.target.value)}
      >
        {sorted.map((item) => (
          <option key={item.id} value={item.id}>
            {date(item)} · {item.title}
          </option>
        ))}
      </select>
      <div className="host-calendar">
        {sorted.map((item) => {
          const { booked } = attendance(
            data.guests.filter((g) => g.eventId === item.id),
          );
          return (
            <button
              key={item.id}
              aria-pressed={event.id === item.id}
              onClick={() => choose(item.id)}
            >
              <small>
                {date(item)} · {status(item)}
              </small>
              <strong>{item.title}</strong>
              <span className="host-meter" aria-hidden>
                <span
                  style={{
                    transform: "scaleX(" + booked / item.capacity + ")",
                  }}
                />
              </span>
              <small>
                {booked} of {item.capacity} seats filled
              </small>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default function HostPage() {
  const { data, update, ready, reset } = useDemo();
  const [section, navigate] = useState<Section>("Gatherings");
  const [selected, choose] = useState("ludo-club");
  const [editor, edit] = useState<EditorState>();
  const [message, notice] = useState("");
  const [resetting, askReset] = useState(false);
  const [generation, setGeneration] = useState(0);
  const event = data.events.find((e) => e.id === selected) || data.events[0];
  const guests = data.guests.filter((g) => g.eventId === event?.id);
  const unread = data.inquiries.filter((i) => !i.read).length;
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => notice(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);
  function save(item: Gathering) {
    const creating = editor?.mode === "create";
    update((d) => {
      if (
        !creating &&
        (!d.events.some((e) => e.id === item.id) ||
          attendance(d.guests.filter((g) => g.eventId === item.id)).booked >
            item.capacity)
      ) {
        notice("The gathering changed. Reopen the editor and try again.");
        return d;
      }
      notice(
        creating
          ? "Draft saved. Preview it before publishing."
          : editor?.mode === "menu"
            ? "Menu saved."
            : "Gathering updated.",
      );
      return {
        ...d,
        events: creating
          ? [...d.events, item]
          : d.events.map((e) => (e.id === item.id ? item : e)),
      };
    });
    choose(item.id);
    navigate("Gatherings");
    edit(undefined);
  }
  function togglePublished() {
    update((d) => ({
      ...d,
      events: d.events.map((e) =>
        e.id === event.id ? { ...e, published: !event.published } : e,
      ),
    }));
    notice(
      event.published
        ? "Returned to drafts."
        : "Published in this browser’s demo.",
    );
  }
  return (
    <main className="host" id="main">
      <div className="host-banner">
        <div className="host-wrap host-strip">
          <h1>
            <span>EyeKhanic Eats</span> Host demo
          </h1>
          <div className="host-actions">
            <Link className="host-tool" href="/">
              Visit site <ArrowUpRight size={16} />
            </Link>
            <button className="host-tool" onClick={() => askReset(true)}>
              <RotateCcw size={15} />
              Reset demo
            </button>
          </div>
        </div>
      </div>
      <div className="host-wrap">
        <p className="host-note host-disclosure">
          Browser-only demo. Use fictional details.
        </p>
        {!ready ? (
          <p role="status">Loading gatherings…</p>
        ) : (
          <>
            <nav className="host-strip host-nav" aria-label="Host dashboard">
              <div className="host-sections">
                {sections.map((s) => (
                  <button
                    key={s}
                    aria-pressed={section === s}
                    onClick={() => navigate(s)}
                  >
                    {s}
                    {s === "Inbox" && unread > 0 ? " (" + unread + ")" : ""}
                  </button>
                ))}
              </div>
              <button
                className="btn"
                aria-label="New gathering"
                onClick={() => edit({ mode: "create", initial: blank() })}
              >
                <Plus size={18} />
                <span>
                  New<span className="host-wide"> gathering</span>
                </span>
              </button>
            </nav>
            {section === "Inbox" ? (
              <Inbox />
            ) : section === "Newsletter" ? (
              <Newsletter />
            ) : event ? (
              <div className="host-stage">
                <EventPicker event={event} choose={choose} />
                <section className="host-work">
                  <div className="host-title">
                    <div className="host-cover">
                      <Photo name={event.image} sizes="200px" />
                    </div>
                    <div>
                      <h2>{event.title}</h2>
                      <p>
                        {date(event, true)} ·{" "}
                        {event.published ? "Published" : "Draft"}
                      </p>
                      <p>
                        {event.venue}, {event.area}
                      </p>
                    </div>
                  </div>
                  <div className="host-actions">
                    <Link
                      href={"/events/" + event.id}
                      target="_blank"
                      rel="noopener"
                      className="host-tool"
                    >
                      Preview <ArrowUpRight size={16} />
                    </Link>
                    <button
                      className="host-tool"
                      aria-label="Edit event"
                      onClick={() => edit({ mode: "edit", initial: event })}
                    >
                      <Pencil size={15} className="host-wide" />
                      <span>
                        Edit<span className="host-wide"> event</span>
                      </span>
                    </button>
                    <button
                      className="host-tool"
                      onClick={() => edit({ mode: "menu", initial: event })}
                    >
                      Edit menu
                    </button>
                    <button
                      aria-label="Duplicate"
                      className="host-tool host-duplicate"
                      onClick={() =>
                        edit({
                          mode: "create",
                          initial: {
                            ...event,
                            id: blank().id,
                            title: ("Copy of " + event.title).slice(0, 90),
                            published: false,
                          },
                        })
                      }
                    >
                      <Copy size={16} />
                      <span>Duplicate</span>
                    </button>
                    <button
                      className={
                        event.published
                          ? "host-tool host-publish"
                          : "btn gold host-publish"
                      }
                      onClick={togglePublished}
                    >
                      {event.published ? "Unpublish" : "Publish"}
                    </button>
                  </div>
                  <Guestbook
                    key={event.id + generation}
                    event={event}
                    guests={guests}
                    notice={notice}
                  />
                </section>
              </div>
            ) : (
              <p>Start with a new gathering or reset the demo.</p>
            )}
            {editor && (
              <EventEditor
                {...editor}
                current={data.events.find((e) => e.id === editor.initial.id)}
                booked={
                  editor.mode === "create" ? 0 : attendance(guests).booked
                }
                onClose={() => edit(undefined)}
                onSave={save}
              />
            )}
          </>
        )}
      </div>
      <Modal
        title="Reset the demo?"
        open={resetting}
        onClose={() => askReset(false)}
      >
        <div className="host-form">
          <p>
            This clears all local edits, tickets, saved events, inquiries and
            newsletter changes across tabs and restores the sample data.
          </p>
          <div className="host-actions">
            <button
              className="btn"
              onClick={() => {
                reset();
                choose("ludo-club");
                navigate("Gatherings");
                setGeneration((g) => g + 1);
                askReset(false);
                notice("Sample data restored.");
              }}
            >
              Reset all demo data
            </button>
            <button className="host-link" onClick={() => askReset(false)}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>
      <div role="status" className="host-notice">
        {message}
      </div>
    </main>
  );
}

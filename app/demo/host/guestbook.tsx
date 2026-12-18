import { useState } from "react";
import { ChevronRight, Download } from "lucide-react";
import { useDemo } from "@/lib/store";
import { categories } from "@/lib/seed";
import { Modal } from "@/components/ui";
import type { Gathering, Guest } from "@/lib/types";
import { attendance, exportList, size } from "./records";

function dish(guest: Guest) {
  return guest.contribution ? "Contribution pledged" : guest.dish || "No dish";
}

function GuestDetails({
  guest,
  event,
  seats,
  onClose,
  notice,
}: {
  guest: Guest;
  event: Gathering;
  seats: number;
  onClose: () => void;
  notice: (message: string) => void;
}) {
  const { update } = useDemo();
  const [cancel, setCancel] = useState(false);
  const waiting = guest.status === "waitlist";
  function change(action: "cancel" | "checkin" | "waitlist" | "confirm") {
    update((data) => {
      const current = data.guests.find((g) => g.id === guest.id);
      const capacity = data.events.find((e) => e.id === event.id)?.capacity;
      if (
        !current ||
        !capacity ||
        current.status !== guest.status ||
        (action === "confirm" &&
          current.quantity +
            attendance(data.guests.filter((g) => g.eventId === event.id))
              .booked >
            capacity)
      ) {
        notice("The guest list changed. Check the latest list and try again.");
        return data;
      }
      const guests = data.guests.flatMap((g): Guest[] => {
        if (g.id !== guest.id) return [g];
        if (action === "cancel") return [];
        if (action === "checkin") return [{ ...g, checkedIn: !g.checkedIn }];
        return [
          {
            ...g,
            status: action === "waitlist" ? "waitlist" : "confirmed",
            checkedIn: false,
          },
        ];
      });
      const result =
        action === "cancel"
          ? "RSVP canceled"
          : action === "waitlist"
            ? "Moved to waitlist"
            : action === "confirm"
              ? "Party confirmed"
              : current.checkedIn
                ? "Check-in undone"
                : "Party checked in";
      notice(result + " for " + guest.name + ".");
      return { ...data, guests };
    });
    onClose();
  }
  return (
    <Modal title={guest.name} open onClose={onClose}>
      <div className="host-form">
        <p>
          {guest.email}
          <br />
          Party of {guest.quantity} ·{" "}
          {waiting ? "Waitlist" : guest.checkedIn ? "Checked in" : "Confirmed"}
          <br />
          Ticket {guest.id}
        </p>
        {cancel ? (
          <>
            <p>
              Remove this entire party and any dish or pledge from {event.title}
              ?
            </p>
            <div className="host-actions">
              <button className="btn" onClick={() => change("cancel")}>
                Remove party
              </button>
              <button className="host-link" onClick={() => setCancel(false)}>
                Keep RSVP
              </button>
            </div>
          </>
        ) : (
          <>
            {(event.potluck || guest.dish || guest.contribution) && (
              <p>
                <strong>{guest.category || "Potluck"}</strong>
                <br />
                {dish(guest)} {guest.dishNotes}
              </p>
            )}
            {guest.dietary && (
              <p>
                <strong>Dietary requests</strong>
                <br />
                {guest.dietary}
              </p>
            )}
            {guest.access && (
              <p>
                <strong>Accessibility</strong>
                <br />
                {guest.access}
              </p>
            )}
            {guest.answer && (
              <p>
                <strong>{event.question || "Registration response"}</strong>
                <br />
                {guest.answer}
              </p>
            )}
            {waiting && guest.quantity > seats && (
              <p>
                Free up {guest.quantity - seats} more seats or increase capacity
                to confirm this party.
              </p>
            )}
            <div className="host-actions">
              {waiting ? (
                <button
                  className="btn"
                  disabled={guest.quantity > seats}
                  onClick={() => change("confirm")}
                >
                  Confirm party
                </button>
              ) : (
                <>
                  <button className="btn" onClick={() => change("checkin")}>
                    {guest.checkedIn ? "Undo check-in" : "Check in party"}
                  </button>
                  {!guest.checkedIn && (
                    <button
                      className="host-link"
                      onClick={() => change("waitlist")}
                    >
                      Move to waitlist
                    </button>
                  )}
                </>
              )}
              <button className="host-link" onClick={() => setCancel(true)}>
                Cancel RSVP
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

function Potluck({ guests }: { guests: Guest[] }) {
  const dishes = guests.filter((g) => g.dish);
  const pledged = guests.filter((g) => g.contribution);
  return (
    <div className="host-summary">
      <h3>Potluck board</h3>
      <p>
        {dishes.length} {dishes.length === 1 ? "dish" : "dishes"} and{" "}
        {pledged.length} contribution{" "}
        {pledged.length === 1 ? "pledge" : "pledges"} from confirmed parties. No
        payments collected.
      </p>
      <dl>
        {categories.map((c) => (
          <div key={c}>
            <dt>{c}</dt>
            <dd>
              {dishes
                .filter((g) => g.category === c)
                .map((g) => g.dish)
                .join(", ") || "Still needed"}
            </dd>
          </div>
        ))}
      </dl>
      {pledged.length > 0 && (
        <p>
          <strong>Pledged by </strong>
          {pledged.map((g) => g.name).join(", ")}
        </p>
      )}
    </div>
  );
}

function Requests({ guests }: { guests: Guest[] }) {
  const needs = guests.filter((g) => g.access || g.dietary);
  return (
    <div className="host-summary">
      <h3>Guest requests</h3>
      {needs.length === 0 ? (
        <p>No requests from confirmed parties.</p>
      ) : (
        <dl>
          {needs.map((g) => (
            <div key={g.id}>
              <dt>{g.name}</dt>
              <dd>
                {g.dietary && <span>Dietary · {g.dietary}</span>}
                {g.access && <span>Access · {g.access}</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function Guestbook({
  event,
  guests,
  notice,
}: {
  event: Gathering;
  guests: Guest[];
  notice: (message: string) => void;
}) {
  const [selected, select] = useState("");
  const [query, search] = useState("");
  const [status, filter] = useState("All");
  const [tab, show] = useState("Guests");
  const guest = guests.find((g) => g.id === selected);
  const { confirmed, booked, arrived, waiting } = attendance(guests);
  const remaining = event.capacity - booked;
  const potluck = event.potluck || guests.some((g) => g.dish || g.contribution);
  const list = guests
    .filter((g) => {
      const match =
        status === "All" ||
        (status === "Waitlist" && g.status === "waitlist") ||
        (status === "Confirmed" && g.status === "confirmed") ||
        (status === "Checked in" && g.checkedIn);
      return (
        match &&
        [g.name, g.id, g.email, g.dish, g.dietary, g.access, g.category]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      );
    })
    .sort((a, b) => Number(!!a.seed) - Number(!!b.seed));
  return (
    <>
      <dl className="host-stats" aria-label="Attendance">
        {[
          ["Guests", booked],
          ["Seats left", remaining],
          ["Waitlist", waiting],
          ["Checked in", arrived],
        ].map(([label, count]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
      <div className="host-strip">
        <div className="host-sections" role="group" aria-label="Guest details">
          {["Guests", ...(potluck ? ["Potluck"] : []), "Requests"].map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => show(t)}>
              {t}
            </button>
          ))}
        </div>
        <button
          className="host-tool host-export"
          aria-label="Export CSV"
          disabled={!list.length}
          onClick={() => exportList(list, event.id)}
        >
          <Download size={16} />
          <span>
            <span className="host-wide">Export </span>CSV
          </span>
        </button>
      </div>
      {tab === "Potluck" && potluck && <Potluck guests={confirmed} />}
      {tab === "Requests" && <Requests guests={confirmed} />}
      <div className="host-filters">
        <input
          name="query"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Find a guest…"
          aria-label="Search guest list"
        />
        <select
          name="status"
          aria-label="Reservation status"
          value={status}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option>Confirmed</option>
          <option>Waitlist</option>
          <option>Checked in</option>
        </select>
      </div>
      <p className="host-note" role="status">
        {list.length} {list.length === 1 ? "RSVP" : "RSVPs"} · {size(list)}{" "}
        {size(list) === 1 ? "person" : "people"}
        {list.some((g) => g.status === "waitlist") && " including waitlist"}
      </p>
      {list.length === 0 && (
        <div className="host-empty">
          {guests.length ? (
            <>
              <p>No matching guests.</p>
              <button
                className="host-link"
                onClick={() => {
                  search("");
                  filter("All");
                }}
              >
                Clear filters
              </button>
            </>
          ) : (
            <p>Guest names will appear here after the first demo RSVP.</p>
          )}
        </div>
      )}
      <div className="host-rows">
        {list.map((g) => (
          <button className="host-row" key={g.id} onClick={() => select(g.id)}>
            <span>
              <strong>{g.name}</strong>
              <small>Party of {g.quantity}</small>
            </span>
            <span>
              {potluck ? dish(g) : g.email}
              <small>
                {g.category || (g.answer && "Registration response")}
              </small>
            </span>
            <span className="host-status">
              {g.status === "waitlist"
                ? "Waitlist"
                : g.checkedIn
                  ? "Checked in"
                  : "Confirmed"}
            </span>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>
      {guest && (
        <GuestDetails
          guest={guest}
          event={event}
          seats={remaining}
          notice={notice}
          onClose={() => select("")}
        />
      )}
    </>
  );
}

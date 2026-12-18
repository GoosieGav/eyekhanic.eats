import { useEffect, useState, type FormEvent } from "react";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { Modal } from "@/components/ui";
import { photos } from "@/lib/photos";
import type { Gathering } from "@/lib/types";
import { tz as chicago } from "@/lib/events";

const categories = [
  "Supper club",
  "Game night",
  "Pop-up",
  "Workshop",
  "Collaboration",
  "Community",
];
const pattern = "yyyy-MM-dd'T'HH:mm";
function localTime(value?: string) {
  return value ? formatInTimeZone(value, chicago, pattern) : "";
}
function instant(value: string) {
  const stamp = fromZonedTime(value, chicago);
  if (!Number.isFinite(stamp.getTime())) return;
  const iso = stamp.toISOString();
  return localTime(iso) === value ? iso : undefined;
}

export type EditorState = {
  mode: "create" | "edit" | "menu";
  initial: Gathering;
};

type EditorProps = EditorState & {
  current?: Gathering;
  booked: number;
  onClose: () => void;
  onSave: (next: Gathering) => void;
};

export function EventEditor({
  mode,
  initial,
  current,
  booked,
  onClose,
  onSave,
}: EditorProps) {
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const create = mode === "create";
  const menuOnly = mode === "menu";
  const stale =
    !create &&
    JSON.stringify(current, Object.keys(current ?? {}).sort()) !==
      JSON.stringify(initial, Object.keys(initial).sort());
  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function dismiss() {
    if (!dirty || window.confirm("Discard unsaved changes?")) onClose();
  }
  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stale) return;
    const form = new FormData(e.currentTarget);
    const read = (id: string) => String(form.get(id) ?? "").trim();
    const lines = (id: string) =>
      read(id)
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);
    const menu = lines("menu");
    if (menuOnly) return onSave({ ...initial, menu });
    const start = instant(read("start"));
    const end = instant(read("end"));
    if (!start || (read("end") && !end))
      return setError(
        "Choose a valid Chicago time outside the daylight saving gap.",
      );
    if (end && end <= start)
      return setError("Choose an end time after the start.");
    if (create && Date.parse(start) <= Date.now())
      return setError("Choose a future date and time for your new gathering.");
    if (
      !read("title") ||
      !read("venue") ||
      !read("area") ||
      !read("description")
    )
      return setError("Fill in the name, venue, area and description.");
    onSave({
      ...initial,
      title: read("title"),
      category: read("category"),
      venue: read("venue"),
      area: read("area"),
      description: read("description"),
      image: read("image"),
      capacity: Number(read("capacity")),
      start,
      end,
      menu,
      agenda: lines("agenda"),
      potluck: form.has("potluck"),
      question: read("question"),
    });
  }
  return (
    <Modal
      title={
        menuOnly ? "Edit menu" : create ? "New gathering" : "Edit gathering"
      }
      open
      onClose={dismiss}
    >
      <form
        className="host-form"
        onSubmit={save}
        autoComplete="off"
        onChange={() => {
          setDirty(true);
          setError("");
        }}
      >
        {menuOnly ? (
          <p>{initial.title}</p>
        ) : (
          <>
            <p>Use fictional details. Times follow Chicago local time.</p>
            <label>
              Gathering name
              <input
                name="title"
                defaultValue={initial.title}
                required
                maxLength={90}
              />
            </label>
            <div className="host-pair">
              <label>
                Event type
                <select
                  name="category"
                  defaultValue={initial.category || categories[0]}
                >
                  {Array.from(
                    new Set([...categories, initial.category].filter(Boolean)),
                  ).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Capacity
                <input
                  name="capacity"
                  type="number"
                  defaultValue={initial.capacity}
                  min={Math.max(1, booked)}
                  max={999}
                  required
                />
                {booked > 0 && (
                  <small>At least {booked} guests already booked.</small>
                )}
              </label>
            </div>
            <div className="host-pair">
              <label>
                Venue
                <input
                  name="venue"
                  defaultValue={initial.venue}
                  required
                  maxLength={90}
                />
              </label>
              <label>
                Neighborhood or city
                <input
                  name="area"
                  defaultValue={initial.area}
                  required
                  maxLength={64}
                />
              </label>
            </div>
            <div className="host-pair">
              <label>
                Starts
                <input
                  name="start"
                  type="datetime-local"
                  min="1900-01-01T00:00"
                  max="9999-12-31T23:59"
                  defaultValue={localTime(initial.start)}
                  required
                />
              </label>
              <label>
                Ends (optional)
                <input
                  name="end"
                  type="datetime-local"
                  min="1900-01-01T00:00"
                  max="9999-12-31T23:59"
                  defaultValue={localTime(initial.end)}
                />
              </label>
            </div>
            <label>
              Description
              <textarea
                name="description"
                defaultValue={initial.description}
                required
                maxLength={800}
                rows={3}
              />
            </label>
            <label>
              Cover photo
              <select name="image" defaultValue={initial.image}>
                {Object.entries(photos).map(([id, p]) => (
                  <option value={id} key={id}>
                    {p.alt}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Schedule (one activity per line)
              <textarea
                name="agenda"
                rows={2}
                defaultValue={initial.agenda?.join("\n")}
                maxLength={500}
              />
            </label>
          </>
        )}
        <label>
          Menu (one dish per line)
          <textarea
            name="menu"
            defaultValue={initial.menu.join("\n")}
            rows={menuOnly ? 7 : 3}
            maxLength={1200}
          />
        </label>
        {!menuOnly && (
          <>
            <label>
              Registration question (optional)
              <input
                name="question"
                defaultValue={initial.question}
                maxLength={160}
                placeholder="For example, your favorite game…"
              />
            </label>
            <label className="host-check">
              <input
                type="checkbox"
                name="potluck"
                defaultChecked={initial.potluck}
              />
              Enable potluck signup
            </label>
          </>
        )}
        {stale ? (
          <p role="alert">
            This gathering changed in another tab. Reopen the editor to see the
            latest version.
          </p>
        ) : (
          error && <p role="alert">{error}</p>
        )}
        <div className="host-actions">
          <button className="btn" type="submit" disabled={stale}>
            {menuOnly ? "Save menu" : create ? "Save draft" : "Save changes"}
          </button>
          <button className="host-link" type="button" onClick={dismiss}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

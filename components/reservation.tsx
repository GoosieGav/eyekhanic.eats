"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ArrowRight, Download } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { z } from "zod";
import { date, past, seats, time } from "@/lib/events";
import { categories } from "@/lib/seed";
import { useDemo } from "@/lib/store";
import type { Gathering, Guest } from "@/lib/types";
import { Chai, Flower } from "./art";
import { Calendar, Share } from "./actions";
import { Modal } from "./ui";
import "./reservation.css";

type Props = { event: Gathering; open: boolean; onClose: () => void };
type Party = { event: Gathering; guest: Guest };
type Fields = Pick<
  Guest,
  | "name"
  | "email"
  | "quantity"
  | "dietary"
  | "access"
  | "dish"
  | "category"
  | "dishNotes"
  | "answer"
> & { choice: "food" | "money" };
const count = (quantity: number) =>
  quantity + (quantity === 1 ? " guest" : " guests");
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "")
    .replace(/s$/, "");
const sample = { name: "Samira Sample", email: "samira@example.com" };
const isMine = (guest: Guest, event: Gathering) =>
  !guest.seed && guest.eventId === event.id;

// The portable pass intentionally omits all contact details and personal requests.
function savePass({ event, guest }: Party, qr: HTMLCanvasElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1320;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const style = getComputedStyle(document.body);
  const wine = style.getPropertyValue("--wine");
  const paper = style.getPropertyValue("--cream");
  const gold = style.getPropertyValue("--gold");
  const serif = style.getPropertyValue("--serif");
  const sans = style.getPropertyValue("--sans");
  ctx.fillStyle = wine;
  ctx.fillRect(0, 0, 1080, 1320);
  ctx.textAlign = "center";
  ctx.fillStyle = gold;
  ctx.font = "600 54px " + serif;
  ctx.fillText("EyeKhanic Eats", 540, 119);
  for (const x of [276, 804]) {
    ctx.save();
    ctx.translate(x, 100);
    for (let index = 0; index < 12; index++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.ellipse(0, 16, 3.2, 9, 0, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }
  // Keep long event names readable by flowing across lines before reducing width.
  const lines = (
    text: string,
    baseline: number,
    size: number,
    font: string,
  ) => {
    ctx.font = "500 " + size + "px " + font;
    const rows = [""];
    for (const word of text.split(" ")) {
      const next = (rows[rows.length - 1] + " " + word).trim();
      if (
        ctx.measureText(next).width > 940 &&
        rows[rows.length - 1] &&
        rows.length < 3
      )
        rows.push(word);
      else rows[rows.length - 1] = next;
    }
    rows.forEach((line, i) =>
      ctx.fillText(
        line,
        540,
        baseline + (i - (rows.length - 1) / 2) * size * 1.1,
        940,
      ),
    );
  };
  ctx.fillStyle = paper;
  lines(event.title, 332, 78, serif);
  ctx.font = "500 46px " + sans;
  ctx.fillText(date(event.start), 540, 533);
  ctx.fillText(time(event), 540, 595);
  lines(event.venue + " · " + event.area, 735, 42, sans);
  ctx.fillStyle = gold;
  ctx.fillRect(0, 878, 1080, 442);
  ctx.fillStyle = wine;
  for (let i = 0; i <= 1080; i += 36) {
    ctx.beginPath();
    ctx.arc(i, 878, 10, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.textAlign = "left";
  ctx.font = "600 64px " + serif;
  ctx.fillText(count(guest.quantity), 66, 1028);
  ctx.font = "600 46px " + sans;
  ctx.fillText(guest.id, 66, 1112, 620);
  ctx.font = "500 36px " + sans;
  ctx.fillText("Demo only · No admission", 66, 1216);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qr, 738, 960, 278, 278);
  const a = document.createElement("a");
  a.download = "eyekhanic-" + guest.id + ".png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}

function Pass({ event, guest }: Party) {
  const qr = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const waiting = guest.status === "waitlist";
  const pass = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = pass.current?.closest<HTMLElement>('[role="dialog"]');
    dialog?.scrollTo(0, 0);
    dialog?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <div className="pass-paper" ref={pass}>
        <div className="pass-top">
          <div>
            <Flower /> EyeKhanic Eats <Flower />
          </div>
          <h3>{event.title}</h3>
          <p>
            {date(event.start)}
            <br />
            {time(event)}
          </p>
          <p>
            {event.venue} · {event.area}
          </p>
        </div>
        <div className="pass-stub">
          <div>
            <strong>{count(guest.quantity)}</strong>
            <span>{guest.id}</span>
            <small>
              {waiting ? "Waitlist only" : "Demo only · No admission"}
            </small>
          </div>
          {waiting ? (
            <Chai />
          ) : (
            <QRCodeCanvas
              ref={qr}
              role="img"
              aria-label="Demo reservation code"
              value={guest.id}
              size={192}
              marginSize={4}
              fgColor="#331524"
            />
          )}
        </div>
      </div>
      <p className="pass-note" role="status">
        {waiting
          ? "You’re on the demo waitlist. No seats are reserved."
          : "Demo RSVP confirmed."}{" "}
        {guest.dish
          ? "Bringing " + guest.dish + "."
          : guest.contribution
            ? "Contribution selected. No payment taken."
            : ""}
      </p>
      {!waiting && (
        <button
          className="btn"
          type="button"
          onClick={() => {
            try {
              if (qr.current) savePass({ event, guest }, qr.current);
              setFailed(false);
            } catch {
              setFailed(true);
            }
          }}
        >
          <Download size={19} aria-hidden />
          Download ticket
        </button>
      )}
      {failed && (
        <p role="alert">
          Download unavailable. Take a screenshot of your ticket instead.
        </p>
      )}
      <div className="row">
        {!waiting && <Calendar event={event} />}
        <Share event={event} />
      </div>
    </>
  );
}

function Signup({
  event,
  guest,
  onFinish,
}: {
  event: Gathering;
  guest?: Guest;
  onFinish: () => void;
}) {
  const { data, update } = useDemo();
  const [initial] = useState({ event, guest });
  const {
    register,
    control,
    trigger,
    clearErrors,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<Fields>({
    defaultValues: {
      name: guest?.name ?? "",
      email: guest?.email ?? "",
      quantity: guest?.quantity ?? 1,
      choice: guest?.contribution ? "money" : "food",
      dish: guest?.dish ?? "",
      category: guest?.category ?? "",
      dietary: guest?.dietary ?? "",
      access: guest?.access ?? "",
      answer: guest?.answer ?? "",
      dishNotes: guest?.dishNotes ?? "",
    },
  });
  const values = useWatch({ control });
  const [step, setStep] = useState(0);
  const [conflict, setConflict] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const others = data.guests.filter(
    (g) =>
      g.eventId === event.id && g.status === "confirmed" && g.id !== guest?.id,
  );
  const available = seats(event, others);
  const waiting = (values.quantity ?? 1) > available;
  const food = event.potluck && values.choice === "food";
  const coverage = categories.map((category) => ({
    category,
    total: others.filter((g) => g.category === category && g.dish).length,
  }));
  const need = coverage
    .filter((c) => c.category !== "Other")
    .sort((a, b) => a.total - b.total)[0];
  const duplicate =
    values.dish &&
    others.some(
      (g) => g.dish && normalize(g.dish) === normalize(values.dish ?? ""),
    );
  const steps = [
    "Your party",
    event.potluck ? "The potluck" : "Guest preferences",
    "Review your RSVP",
  ];
  useEffect(() => {
    const title = heading.current;
    if (!title) return;
    title.closest('[role="dialog"]')?.scrollTo(0, 0);
    title.focus({ preventScroll: true });
  }, [step]);
  async function advance(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) {
      if (
        await trigger(
          step === 0
            ? ["name", "email", "quantity"]
            : food
              ? ["dish", "category"]
              : [],
          { shouldFocus: true },
        )
      )
        setStep(step + 1);
      return;
    }
    const f = getValues();
    const next: Guest = {
      eventId: event.id,
      id:
        guest?.id ??
        "EE-" +
          crypto
            .getRandomValues(new Uint32Array(1))[0]
            .toString(16)
            .toUpperCase()
            .padStart(8, "0"),
      name: f.name.trim(),
      email: f.email.trim(),
      quantity: f.quantity,
      dietary: f.dietary.trim(),
      access: f.access.trim(),
      status: waiting ? "waitlist" : "confirmed",
      ...(event.question && { answer: f.answer?.trim() }),
      ...(event.potluck &&
        (food
          ? {
              dish: f.dish?.trim(),
              category: f.category,
              dishNotes: f.dishNotes?.trim(),
            }
          : { contribution: true })),
    };
    let saved = false;
    update((prev) => {
      const live = prev.events.find((item) => item.id === event.id);
      const mine = prev.guests.find((item) => isMine(item, event));
      const rest = prev.guests.filter((g) => !isMine(g, event));
      if (
        !live?.published ||
        past(live, Date.now()) ||
        live.start !== initial.event.start ||
        live.potluck !== initial.event.potluck ||
        live.question !== initial.event.question ||
        mine?.status !== initial.guest?.status ||
        mine?.id !== guest?.id ||
        mine?.checkedIn ||
        seats(live, rest) < f.quantity !== waiting
      )
        return prev;
      saved = true;
      return { ...prev, guests: [...rest, next] };
    });
    if (saved) onFinish();
    else setConflict(true);
  }
  return (
    <form
      noValidate
      autoComplete="off"
      className="rsvp-form"
      onChange={(e) => clearErrors(e.target.name as keyof Fields)}
      onSubmit={advance}
    >
      <div className="rsvp-progress" aria-hidden>
        {steps.map((title, i) => (
          <span key={title} data-active={i <= step} />
        ))}
      </div>
      <h3 ref={heading} tabIndex={-1}>
        <span>Step {step + 1} of 3</span>
        {steps[step]}
      </h3>
      {step === 0 && (
        <>
          <div className="rsvp-hint">
            Use fictional details. This demo saves entries in this browser only.
            No email or real booking.
          </div>
          {!guest && (
            <button
              className="rsvp-sample"
              type="button"
              onClick={() => {
                setValue("name", sample.name, { shouldValidate: true });
                setValue("email", sample.email, { shouldValidate: true });
                setValue("quantity", Math.min(2, event.capacity));
              }}
            >
              Use sample guest
            </button>
          )}
          <label>
            Guest name
            <input
              {...register("name", {
                validate: (v) => !!v.trim() || "Enter a guest name.",
              })}
              maxLength={80}
              autoComplete="off"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </label>
          {errors.name && (
            <small role="alert" id="name-error">
              {errors.name.message}
            </small>
          )}
          <label>
            Email
            <input
              type="email"
              {...register("email", {
                validate: (v) =>
                  z.email().safeParse(v.trim()).success ||
                  "Enter a valid email, such as sam@example.com.",
              })}
              maxLength={254}
              autoComplete="off"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </label>
          {errors.email && (
            <small role="alert" id="email-error">
              {errors.email.message}
            </small>
          )}
          <label>
            Party size
            <select
              {...register("quantity", {
                valueAsNumber: true,
                min: 1,
                max: event.capacity,
              })}
            >
              {Array.from({ length: Math.min(event.capacity, 999) }, (_, i) => (
                <option value={i + 1} key={i}>
                  {count(i + 1)}
                </option>
              ))}
            </select>
          </label>
          {errors.quantity && (
            <small role="alert">
              Choose a party within the gathering’s capacity.
            </small>
          )}
        </>
      )}
      {step === 1 && (
        <>
          {event.potluck && (
            <>
              <fieldset>
                <legend>How will you join in?</legend>
                <div className="rsvp-choices">
                  <label>
                    <input type="radio" value="food" {...register("choice")} />
                    Bring a dish
                  </label>
                  <label>
                    <input type="radio" value="money" {...register("choice")} />
                    Contribute
                  </label>
                </div>
              </fieldset>
              {food ? (
                <>
                  <label>
                    Dish name
                    <input
                      {...register("dish", {
                        validate: (v) =>
                          !!v?.trim() || "Enter the dish you’ll bring.",
                      })}
                      maxLength={80}
                      aria-invalid={!!errors.dish}
                      aria-describedby={errors.dish ? "dish-error" : undefined}
                    />
                  </label>
                  {errors.dish && (
                    <small id="dish-error" role="alert">
                      {errors.dish.message}
                    </small>
                  )}
                  {duplicate && (
                    <div role="status" className="rsvp-hint">
                      Someone’s already bringing this dish. Another serving is
                      welcome. We could also use more{" "}
                      {need.category.toLowerCase()}.
                    </div>
                  )}
                  <label>
                    Category
                    <select
                      {...register("category", {
                        required: "Choose a dish category.",
                      })}
                      aria-invalid={!!errors.category}
                      aria-describedby={
                        errors.category ? "category-error" : undefined
                      }
                    >
                      <option value="">Select a category</option>
                      {coverage.map((c) => (
                        <option key={c.category} value={c.category}>
                          {c.category}
                        </option>
                      ))}
                    </select>
                  </label>
                  {errors.category && (
                    <small id="category-error" role="alert">
                      {errors.category.message}
                    </small>
                  )}
                  <div className="rsvp-covered">
                    <strong>Already on the table</strong>
                    <div>
                      {coverage.map((c) => (
                        <span key={c.category}>
                          {c.category} · {c.total}
                        </span>
                      ))}
                    </div>
                  </div>
                  <label>
                    Ingredients or allergens (optional)
                    <input {...register("dishNotes")} maxLength={200} />
                  </label>
                </>
              ) : (
                <div className="rsvp-hint">
                  {event.id === "ludo-club"
                    ? "Pledge $15 toward shared food."
                    : "Chip in toward shared food."}{" "}
                  This demo doesn’t take payments.
                </div>
              )}
            </>
          )}
          {event.question && (
            <label>
              {event.question} (optional)
              <input {...register("answer")} maxLength={250} />
            </label>
          )}
          <label>
            Dietary preferences (optional)
            <input {...register("dietary")} maxLength={250} />
          </label>
          <label>
            Accessibility requests (optional)
            <input {...register("access")} maxLength={250} />
          </label>
        </>
      )}
      {step === 2 && (
        <>
          <div className="rsvp-review">
            <strong>
              {date(event.start)}
              <br />
              {time(event)}
            </strong>
            <div>
              {event.venue} · {event.area}
            </div>
            <hr />
            <strong>
              {values.name} · {count(values.quantity ?? 1)}
            </strong>
            <div>{values.email}</div>
            {event.potluck && (
              <p>
                {food
                  ? values.dish + " · " + values.category
                  : "Food contribution · No payment"}
              </p>
            )}
            {food && values.dishNotes && (
              <p>Ingredients · {values.dishNotes}</p>
            )}
            {values.answer && (
              <p>
                {event.question} {values.answer}
              </p>
            )}
            {values.dietary && <p>Dietary · {values.dietary}</p>}
            {values.access && <p>Accessibility · {values.access}</p>}
          </div>
          <small>Demo only. No actual booking, payment or message.</small>
        </>
      )}
      {waiting && (
        <div role="status" className="rsvp-hint">
          {available === 0
            ? "This gathering is full."
            : "Only " + available + " seats available."}{" "}
          Your whole party will join the demo waitlist.
          {guest?.status === "confirmed" &&
            " This releases your current seats."}
        </div>
      )}
      {conflict && (
        <div role="alert">
          The guest list changed. Close and reopen the gathering to see current
          availability.
        </div>
      )}
      <div className="rsvp-actions">
        {step > 0 && (
          <button
            type="button"
            className="text-link"
            onClick={() => setStep(step - 1)}
          >
            Back
          </button>
        )}
        <button type="submit" className="btn">
          {
            [
              "Continue",
              "Review RSVP",
              waiting
                ? "Join demo waitlist"
                : guest
                  ? "Save changes"
                  : "Confirm demo RSVP",
            ][step]
          }
          <ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </form>
  );
}

function ReservationBody({
  event,
  guest,
  onClose,
}: {
  event: Gathering;
  guest?: Guest;
  onClose: () => void;
}) {
  const { update, ready } = useDemo();
  const [editing, setEditing] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const cancelPrompt = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (canceling) cancelPrompt.current?.focus();
  }, [canceling]);
  if (!ready) return <p role="status">Loading guest list…</p>;
  if (!guest || (editing && !guest.checkedIn))
    return (
      <Signup
        key={guest?.id ?? "new"}
        event={event}
        guest={guest}
        onFinish={() => setEditing(false)}
      />
    );
  if (canceling && !guest.checkedIn)
    return (
      <>
        <p ref={cancelPrompt} tabIndex={-1}>
          Remove your party of {guest.quantity} from {event.title}? This will
          delete your demo RSVP{guest.dish ? " and dish" : ""}.
        </p>
        <div className="rsvp-actions">
          <button
            type="button"
            className="text-link"
            onClick={() => setCanceling(false)}
          >
            Keep RSVP
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              update((prev) => ({
                ...prev,
                guests: prev.guests.filter(
                  (g) => g.id !== guest.id || g.checkedIn,
                ),
              }));
              onClose();
            }}
          >
            Confirm cancellation
          </button>
        </div>
      </>
    );
  return (
    <div className="rsvp-result">
      <Pass event={event} guest={guest} />
      {guest.checkedIn ? (
        <p>Checked in. Ask the host to change this RSVP.</p>
      ) : (
        <div className="rsvp-actions">
          <button
            type="button"
            className="text-link"
            onClick={() => setEditing(true)}
          >
            Edit RSVP
          </button>
          <button
            type="button"
            className="text-link"
            onClick={() => setCanceling(true)}
          >
            Cancel RSVP
          </button>
        </div>
      )}
    </div>
  );
}

export function Reservation({ event, open, onClose }: Props) {
  const { data } = useDemo();
  const guest = data.guests.find((item) => isMine(item, event));
  return (
    <Modal
      title={guest ? "Your demo RSVP" : event.title}
      open={open}
      onClose={onClose}
      className="rsvp-modal"
    >
      <ReservationBody event={event} guest={guest} onClose={onClose} />
    </Modal>
  );
}

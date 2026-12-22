"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Check, Link2 } from "lucide-react";
import type { Gathering } from "@/lib/content";
import { Panel, Counter } from "./shell";
import { Star } from "./art";
export function RSVP({ event }: { event: Gathering }) {
  const key = "eyekhanic-event-" + event.slug;
  const [saved, save] = useState(0);
  const [qty, set] = useState(1);
  const [step, show] = useState<"form" | "success" | "cancel" | null>(null);
  const [copied, copy] = useState("");
  const [temporary, warn] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function restore() {
      try {
        const n = Number(localStorage.getItem(key));
        save([1, 2, 3, 4].includes(n) ? n : 0);
      } catch {
        warn(true);
      }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, [key]);
  function commit(n: number) {
    save(n);
    try {
      if (n) localStorage.setItem(key, String(n));
      else localStorage.removeItem(key);
    } catch {
      warn(true);
    }
    show(n ? "success" : null);
  }
  const guests = saved === 1 ? "1 guest" : saved + " guests";
  return (
    <>
      <div className="actions">
        <button
          className="btn"
          ref={trigger}
          aria-haspopup="dialog"
          onClick={() => {
            set(saved || 1);
            show("form");
          }}
        >
          {saved ? "Edit RSVP" : "RSVP for demo"}
          <ArrowRight size={18} />
        </button>
        <button
          className="textlink"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              copy("Copied");
              setTimeout(() => copy(""), 2800);
            } catch {
              copy(location.href);
            }
          }}
        >
          <Link2 size={19} />
          {copied === "Copied" ? "Link copied" : "Copy link"}
        </button>
      </div>
      <div role="status">
        {saved > 0 && (
          <p className="note">
            Demo RSVP for {guests} saved{" "}
            {temporary ? "until you reload" : "in this browser"}.
          </p>
        )}
        {copied.startsWith("http") && <p className="note">{copied}</p>}
      </div>
      <Panel
        title={step === "cancel" ? "Cancel RSVP?" : event.title}
        open={!!step}
        close={() => show(null)}
        returnTo={trigger}
      >
        {step === "success" ? (
          <div className="end">
            <Star size={60} />
            <h3>Demo RSVP saved</h3>
            <p>
              {guests} for {event.title}. This preview doesn’t reserve seats or
              send email.
            </p>
            <button className="btn" onClick={() => show(null)}>
              Done <Check size={18} />
            </button>
          </div>
        ) : step === "cancel" ? (
          <>
            <p>Remove your demo RSVP for {event.title} from this browser?</p>
            <button className="btn wide" onClick={() => commit(0)}>
              Remove RSVP
            </button>
            <button className="secondary" onClick={() => show("form")}>
              Keep RSVP
            </button>
          </>
        ) : (
          <>
            <p>
              {event.neighborhood} · {event.time} CT
            </p>
            <div className="between item">
              <strong>Guests, including you</strong>
              <Counter label="guests" value={qty} set={set} max={4} />
            </div>
            <p className="note">
              This demo saves only your party size{" "}
              {temporary ? "until you reload" : "in this browser"}. No real
              seats are reserved.
            </p>
            <button className="btn wide" onClick={() => commit(qty)}>
              {saved ? "Save changes" : "Confirm demo RSVP"}
            </button>
            {!!saved && (
              <button className="secondary" onClick={() => show("cancel")}>
                Cancel RSVP
              </button>
            )}
          </>
        )}
      </Panel>
    </>
  );
}

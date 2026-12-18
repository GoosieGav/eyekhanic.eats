"use client";
import {
  Bookmark,
  CalendarPlus,
  Copy,
  Share2,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import type { Gathering } from "@/lib/types";
import { Modal } from "./ui";
type Props = { event: Gathering };
export function Save({ event }: Props) {
  const { data, update } = useDemo();
  const saved = data.saved.includes(event.id);
  return (
    <button
      className="icon"
      aria-label={(saved ? "Unsave " : "Save ") + event.title}
      aria-pressed={saved}
      onClick={() =>
        update((d) => ({
          ...d,
          saved: d.saved.includes(event.id)
            ? d.saved.filter((s) => s !== event.id)
            : [...d.saved, event.id],
        }))
      }
    >
      <Bookmark fill={saved ? "currentColor" : "none"} size={21} />
    </button>
  );
}
export function Share({ event }: Props) {
  const [url, set] = useState(""),
    [feedback, message] = useState("");
  const share = async () => {
    const link = window.location.origin + "/events/" + event.id;
    if (navigator.share && !event.id.startsWith("gathering-")) {
      try {
        await navigator.share({ title: event.title, url: link });
        return;
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") return;
      }
    }
    set(link);
    message("");
  };
  return (
    <>
      <button className="text-link" onClick={share}>
        <Share2 size={18} /> Share
      </button>
      <Modal open={!!url} onClose={() => set("")} title="Share gathering">
        <label>
          Invitation link
          <input readOnly onFocus={(e) => e.target.select()} value={url} />
        </label>
        <button
          className="text-link"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              message("Copied");
            } catch {
              message("Select and copy the link above.");
            }
          }}
        >
          <Copy size={18} />
          Copy link
        </button>{" "}
        <span role="status">{feedback}</span>
        {event.id.startsWith("gathering-") && (
          <p>Host-created previews are only available in this browser.</p>
        )}
      </Modal>
    </>
  );
}
const stamp = (s: string) =>
  new Date(s)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d+Z/, "Z");
const escapeText = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/[\r\n]+/g, "\\n")
    .replace(/[,;]/g, "\\$&");
export function Calendar({ event: e }: Props) {
  const [open, set] = useState(false);
  const title = (e.source ? "" : "[Demo] ") + e.title;
  const location = e.source
    ? e.venue + ", " + e.area + ", IL"
    : "Demonstration only";
  const start = stamp(e.start),
    end = stamp(e.end || new Date(Date.parse(e.start) + 3600000).toISOString());
  const google = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: start + "/" + end,
    location,
    ctz: "America/Chicago",
  });
  function download() {
    const body = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ZAG//Gatherings//EN",
      "BEGIN:VEVENT",
      "UID:" + e.id + "@eyekhanic.example",
      "DTSTAMP:" + stamp(new Date().toISOString()),
      "DTSTART:" + start,
      "DTEND:" + end,
      "SUMMARY:" + escapeText(title),
      "LOCATION:" + escapeText(location),
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([body], { type: "text/calendar;charset=utf-8" }),
    );
    a.download = e.id + ".ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  return (
    <>
      <button className="text-link" onClick={() => set(true)}>
        <CalendarPlus size={18} />
        Add to calendar
      </button>
      <Modal open={open} onClose={() => set(false)} title="Add to calendar">
        <p>{title}</p>
        <div className="row">
          <a
            href={"https://calendar.google.com/calendar/render?" + google}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Google Calendar <ArrowUpRight size={18} />
          </a>
          <button className="text-link" onClick={download}>
            Download ICS <Download size={18} />
          </button>
        </div>
      </Modal>
    </>
  );
}

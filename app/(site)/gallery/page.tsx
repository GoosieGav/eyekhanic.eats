import Link from "next/link";
import { historyEvents, instagram, date } from "@/lib/events";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Album from "./album";
import "./gallery.css";

export const metadata = { title: "Gallery & gathering archive" };

const imagePairs: Record<string, string[]> = {
  friendsgiving: ["gathering", "hero"],
  "ramadan-nights": ["chai", "kitchen"],
  "wobbly-pottery": ["pottery", "sweet"],
  "journey-to-pakistan": ["feast", "supper"],
};

const archive = historyEvents
  .filter((event) => imagePairs[event.id])
  .map((event) => ({
    slug: event.id,
    title: event.title,
    area: event.area,
    date: date(event.start, {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    images: imagePairs[event.id],
  }));

export default function Gallery() {
  return (
    <div className="wrap section photo-essay">
      <div className="album-heading">
        <h1 className="page-title">At the table</h1>
        <p className="lead">
          A gallery of illustrative photographs inspired by past gatherings.
          Follow EyeKhanic Eats on{" "}
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            Instagram
            <ArrowUpRight size={17} aria-hidden />
          </a>
          .
        </p>
      </div>
      <Album collections={archive} />
      <section className="album-archive" id="archive">
        <h2>Past gatherings</h2>
        {archive.map(({ slug, title, date, area }) => (
          <Link key={slug} href={`/events/${slug}`}>
            <span>{date}</span>
            <strong>{title}</strong>
            <span>{area}</span>
            <ArrowRight aria-hidden />
          </Link>
        ))}
        <Link className="btn" href="/events">
          Upcoming gatherings
          <ArrowRight size={19} aria-hidden />
        </Link>
      </section>
    </div>
  );
}

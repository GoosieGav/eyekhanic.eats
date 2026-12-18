"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Plus, Printer } from "lucide-react";
import { Flower } from "@/components/art";
import { Photo } from "@/components/photo";
import { date, historyEvents, press } from "@/lib/events";
import { useDemo } from "@/lib/store";

import { ramadanDishes as dishes } from "@/lib/menu";

const pilsen = historyEvents.find((event) => event.id === "ramadan-nights")!;

export function MenuBook() {
  const { data } = useDemo();
  const [selected, setSelected] = useState(pilsen.id);
  const samples = data.events.filter(
    (event) => event.published && event.menu.length > 0,
  );
  const event = samples.find((item) => item.id === selected) ?? pilsen;
  const archive = event === pilsen;
  return (
    <div className="menu-book section wrap">
      <div className="menu-intro">
        <h1 className="page-title">Menus</h1>
        <p className="lead">
          The menu changes with the gathering. Look back at a night in Pilsen
          {samples.length > 0 ? " or browse a sample menu" : ""}.
        </p>
        <label>
          Choose a gathering
          <select
            value={event.id}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value={pilsen.id}>{pilsen.title} (past menu)</option>
            {samples.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} (demo)
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="text-link"
          onClick={() => window.print()}
        >
          <Printer size={18} aria-hidden="true" />
          Print menu or save as PDF
        </button>
      </div>
      <article className="menu-paper" aria-labelledby="menu-title">
        <div className="menu-flourish">
          <Flower />
        </div>
        <div aria-live="polite" aria-atomic="true">
          <span>
            {archive ? "Past menu" : "Demo menu"} · {date(event.start)}
          </span>
          <h2 id="menu-title">{event.title}</h2>
          <p>
            {event.venue}, {event.area}
          </p>
        </div>
        {archive ? (
          <>
            {(["Savory", "Sweet"] as const).map((course) => (
              <section key={course}>
                <h3>{course}</h3>
                {dishes
                  .filter((item) => item.course === course)
                  .map((dish) => (
                    <details key={dish.name}>
                      <summary>
                        {dish.name}
                        <Plus size={20} aria-hidden="true" />
                      </summary>
                      <p>{dish.note}</p>
                    </details>
                  ))}
              </section>
            ))}
            <p>
              From <a href={press}>WTTW Chicago’s coverage</a> of the pop-up.
            </p>
          </>
        ) : (
          <ul>
            {event.menu.map((name, index) => (
              <li key={index}>{name}</li>
            ))}
          </ul>
        )}
        <p className="menu-warning">
          For dietary and allergy questions, check with the host before
          attending.
        </p>
        <Link className="btn outline" href={"/events/" + event.id}>
          View gathering <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </article>
      <figure>
        <div>
          <Photo
            name="kitchen"
            priority
            sizes="(max-width: 760px) 88vw, 36vw"
          />
        </div>
        <figcaption>Illustrative photo by Raman.</figcaption>
      </figure>
    </div>
  );
}

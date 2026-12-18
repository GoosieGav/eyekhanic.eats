import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { date, historyEvents, press } from "@/lib/events";
import "./story.css";

export const metadata = {
  title: "Our story",
  description:
    "Meet Maryam Khan and revisit EyeKhanic Eats gatherings across Chicago, from a Pakistani supper club in Skokie to Ludo in Logan Square.",
};

const interview =
  "https://www.citybureau.org/newswire/2025/11/19/old-school-to-gen-z-chicago-neighbors-talk-generational-change";

const moments = [
  [
    "journey-to-pakistan",
    "Brown Girls Food Club joined EyeKhanic Eats at Complimentary Cafe for a first supper exploring Pakistan’s regional cooking over several courses.",
  ],
  [
    "wobbly-pottery",
    "Steph sculpted food from clay. Maryam brought the edible kind, with South Asian street food and baked goods at The Center of Order and Experimentation.",
  ],
  [
    "ramadan-nights",
    "La Malinche kept the lights on after evening prayers. A neighborhood churro maker supplied the finishing touch for Maryam’s halwa.",
  ],
  [
    "friendsgiving",
    "The invitation to Arwa Yemeni Coffee asked guests to bring a dish or chip in for the potluck before a round of Ludo.",
  ],
];

function Spectacles() {
  return (
    <svg
      viewBox="0 0 188 92"
      fill="none"
      aria-hidden="true"
      className="story-glasses"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 51 52 13q6-5 9 3l2 8m113 27-40-38q-6-5-9 3l-2 8" />
      <g fill="var(--rose)">
        <path d="M8 42Q38 30 81 43C80 93 16 99 8 42ZM180 42Q150 30 107 43C108 93 172 99 180 42Z" />
      </g>
      <path d="M81 47q13-12 26 0M4 46l5-1m175 1-5-1M27 54l6-6m1 12 10-11m81 5 6-6m1 12 10-11" />
      <path
        d="M94 3q2 13 11 14-9 1-11 13-2-12-11-13 9-1 11-14"
        fill="var(--gold)"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export default function StoryPage() {
  return (
    <>
      <article className="story-opening wrap section">
        <div>
          <h1 className="page-title">Our story</h1>
          <p className="lead">
            By day, Maryam Khan is an optometrist. After hours, you might find
            her serving a family recipe at a café in Pilsen.
          </p>
          <p>
            Maryam’s father once ran a restaurant. As co-founder of EyeKhanic
            Eats, she takes a different route through Chicago, setting the table
            in cafés, art spaces and neighborhood gathering spots.
          </p>
          <p>
            Pakistani cooking is the starting point. What happens next depends
            on who’s at the table. In Skokie, it was a supper club exploring
            regional dishes. In Logan Square, it was a potluck with a game of
            Ludo.
          </p>
          <Link className="btn" href="/events">
            Find a gathering <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <div className="story-pour">
            <Photo
              name="chai"
              priority
              sizes="(max-width: 790px) 84vw, (max-width: 1580px) 40vw, 640px"
            />
          </div>
          <Spectacles />
          <figcaption>Illustrative photo by Ajoy Das.</figcaption>
        </figure>
      </article>

      <section className="story-feature section">
        <div className="wrap">
          <blockquote cite={press}>
            “My full-time job pays the bills, and this pays the passion.”
          </blockquote>
          <p>Maryam Khan, speaking with Lisa Shames</p>
          <div>
            <a href={press}>
              Read the WTTW feature{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href={interview}>
              City Bureau interview{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="story-timeline section wrap">
        <h2>Tables we’ve shared</h2>
        <ol>
          {moments.map(([id, copy]) => {
            const event = historyEvents.find((item) => item.id === id);
            if (!event) return null;
            return (
              <li key={id}>
                <Link href={"/events/" + id}>
                  <div>
                    <time dateTime={event.start}>{date(event.start)}</time>
                    <span>{event.area}</span>
                  </div>
                  <div>
                    <h3>{event.title}</h3>
                    <p>{copy}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ol>
        <Link className="btn outline" href="/collaborate">
          Plan something together <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}

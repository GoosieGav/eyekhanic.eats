import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Flower, HeroArt, Chai } from "@/components/art";
import { Photo } from "@/components/photo";
import { ComingUp } from "@/components/coming";
import { historyEvents } from "@/lib/events";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap opening">
          <div className="intro">
            <div className="location">
              <Flower />
              Chicago, Illinois
            </div>
            <h1>
              Good food.
              <br />
              Better
              <svg
                className="rays"
                viewBox="0 0 75 68"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6 36Q6 9 14 3Q21 0 19 9L10 36Q8 42 6 36M22 41Q42 13 52 15Q60 18 51 24L25 45Q19 49 22 41M34 54Q67 45 70 52Q76 60 63 59L34 58Q29 56 34 54" />
              </svg>
              <br />
              <em>company.</em>
            </h1>
            <p>
              Pakistani supper clubs, pop-ups and game nights across Chicago.
            </p>
            <div className="row">
              <Link className="btn gold" href="#upcoming">
                Explore gatherings <ArrowDown size={19} />
              </Link>
              <Link className="text-link" href="/our-story">
                Our story <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>
      <ComingUp />
      <section className="wrap section story-band">
        <div className="still">
          <Photo name="kitchen" />
        </div>
        <div>
          <Chai />
          <h2>
            A different table
            <br />
            every time.
          </h2>
          <p className="lead">
            A café in Skokie for a tour of Pakistan by plate. A night in Pilsen
            for chai and churro halwa. A potluck in Logan Square where the Ludo
            board comes out.
          </p>
          <p>
            For co-founder and optometrist Maryam Khan, cooking is a creative
            outlet. The best part is who shows up to share it.
          </p>
          <Link href="/our-story" className="text-link">
            Meet EyeKhanic Eats <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="menu-band">
        <div className="wrap section">
          <div>
            <Flower />
            <h2>
              One night
              <br />
              in Pilsen
            </h2>
            <p className="lead">From the Ramadan Nights menu, March 2026</p>
            <Link className="btn outline" href="/menus">
              Explore menus <ArrowRight size={18} />
            </Link>
          </div>
          <ul>
            {historyEvents
              .find((e) => e.id === "ramadan-nights")!
              .menu.map((m) => (
                <li key={m}>{m}</li>
              ))}
          </ul>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-title">
          <h2>Around the table</h2>
          <Link href="/gallery" className="text-link">
            See gallery <ArrowRight size={18} />
          </Link>
        </div>
        <div className="photo-strip">
          {["feast", "sweet", "pottery"].map((name) => (
            <Link key={name} href="/gallery">
              <Photo name={name} sizes="(max-width:700px) 45vw, 32vw" />
            </Link>
          ))}
        </div>
        <div className="archive-links">
          <h3>Past gatherings</h3>
          {historyEvents.slice(1).map((e) => (
            <Link key={e.id} href={"/events/" + e.id}>
              {e.title} <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

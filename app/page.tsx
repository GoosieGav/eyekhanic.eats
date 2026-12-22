import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Posters } from "@/components/posters";
import { Art, Star } from "@/components/art";
export default function Home() {
  return (
    <>
      <section className="wrap opening">
        <div className="invite">
          <div className="eyebrow">
            <span className="sprig" />A cultural collective
            <span className="sprig" />
          </div>
          <h1>
            Many cultures.
            <br />
            <em>One city.</em>
          </h1>
          <p>
            EyeKhanic brings people together across Chicago through game nights,
            creative workshops, and live music.
          </p>
          <div className="actions">
            <Link className="btn" href="/gatherings">
              Explore gatherings <ArrowRight size={20} />
            </Link>
            <Link className="textlink" href="/our-story">
              Our story <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="vessel">
          <Art
            id="chicago"
            eager
            alt="The Chicago skyline rises from a patchwork vessel surrounded by flowers and birds"
            sizes="(max-width: 760px) 94vw, (max-width: 1450px) 44vw, 635px"
          />
        </div>
      </section>
      <div className="weave" />
      <section className="wrap listings">
        <div className="between sectionhead">
          <h2>Upcoming gatherings</h2>
          <Link href="/gatherings" className="textlink">
            View all <ArrowRight size={18} />
          </Link>
        </div>
        <Posters />
        <p className="note">Sample gatherings for this preview.</p>
      </section>
      <section className="spot">
        <div className="wrap pair">
          <div className="print">
            <Art
              id="people"
              alt="A circle of friends by Lake Michigan"
              sizes="(max-width:760px) 100vw, 580px"
            />
          </div>
          <div>
            <Star />
            <h2>
              Come on your own.
              <br />
              Leave with friends.
            </h2>
            <p>
              Our gatherings grow out of South Asian traditions and the
              neighborhoods we call home. There’s always room for a first-timer.
            </p>
            <Link className="textlink" href="/our-story">
              Meet the collective <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap pair feature">
        <div>
          <h2>Carry a little Chicago.</h2>
          <p>
            Our patchwork skyline, printed on a canvas tote. Take a piece of the
            collective with you.
          </p>
          <Link className="btn" href="/merch">
            Shop merch <ArrowRight size={19} />
          </Link>
        </div>
        <div className="print">
          <Art
            id="carry"
            alt="A canvas EyeKhanic tote worn over the shoulder"
            sizes="(max-width:760px) 100vw, 500px"
          />
        </div>
      </section>
    </>
  );
}

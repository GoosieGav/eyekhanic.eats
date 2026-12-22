import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { Posters } from "@/components/posters";
import { Art } from "@/components/art";
import { Album } from "@/components/album";
import { Visit } from "@/components/visit";
import { Shop } from "@/components/shell";
import "./home.css";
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
            Meet Chicago
            <br />
            <em>through its people</em>
          </h1>
          <p>
            Join EyeKhanic for a round of Ludo in Logan Square, an afternoon of
            block printing in Pilsen, or an evening of poetry and music in
            Albany Park.
          </p>
          <div className="actions">
            <Link className="btn" href="/gatherings">
              Explore gatherings <ArrowRight size={20} />
            </Link>
            <a className="peekInside" href="#inside">
              <span className="miniatures">
                {["friends", "blocks", "tabla"].map((id) => (
                  <span key={id}>
                    <Art id={id} sizes="55px" alt="" />
                  </span>
                ))}
              </span>
              <span>
                Take a look inside <ArrowDownRight size={16} />
              </span>
            </a>
          </div>
        </div>
        <div className="vessel">
          <Art
            id="chicago"
            eager
            alt="The Chicago skyline rises from a patchwork vessel surrounded by flowers and birds"
            sizes="(max-width: 800px) 94vw, (max-width: 1450px) 44vw, 635px"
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
        <p className="note">
          The gatherings and photos in this preview are illustrative.
        </p>
      </section>
      <Album />
      <Visit />
      <section className="goods">
        <div className="wrap">
          <div className="between sectionhead">
            <h2>From the collective</h2>
            <Link href="/merch" className="textlink">
              Shop merch <ArrowRight size={18} />
            </Link>
          </div>
          <Shop showcase />
          <p className="note">
            Sample collection and prices. You can try the bag without placing an
            order.
          </p>
        </div>
      </section>
    </>
  );
}

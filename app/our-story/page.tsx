import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Art, Instagram } from "@/components/art";
import { instagram } from "@/lib/content";
export const metadata = { title: "Our story" };
export default function Story() {
  return (
    <>
      <div className="wrap inner pair story">
        <div>
          <div className="eyebrow">
            <span className="sprig" />
            Our story
          </div>
          <h1>
            How we found <em>each other</em>
          </h1>
          <p>
            EyeKhanic began with people sharing a meal. What stayed with us were
            the conversations, the games that went on late, and the friends who
            kept coming back.
          </p>
          <p>
            Today we’re a cultural collective with South Asian roots. We gather
            in different corners of Chicago to make prints, listen to poetry,
            and play a few rounds of Ludo.
          </p>
        </div>
        <div className="print">
          <Art
            id="people"
            alt="Friends together by the Chicago lakefront"
            sizes="(max-width:760px) 100vw, 600px"
            eager
          />
        </div>
      </div>
      <div className="weave" />
      <section className="wrap centered">
        <h2>There’s room for you.</h2>
        <p>
          If you’re new to Chicago, come to a gathering. Have a space, a skill,
          or an idea you’d like to share? Send us a message on Instagram.
        </p>
        <div className="actions">
          <Link className="btn" href="/gatherings">
            Find a gathering <ArrowRight size={20} />
          </Link>
          <a href={instagram} className="textlink">
            <Instagram /> @eyekhanic.co
          </a>
        </div>
      </section>
    </>
  );
}

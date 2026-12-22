import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { day, gatherings } from "@/lib/content";
import { Art } from "@/components/art";
import { RSVP } from "@/components/rsvp";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return gatherings.map(({ slug }) => ({ slug }));
}
async function getEvent({ params }: Props) {
  const { slug } = await params;
  return gatherings.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await getEvent(props)).title };
}
export default async function Detail(props: Props) {
  const e = await getEvent(props);
  return (
    <article className="wrap detail">
      <Link href="/gatherings" className="textlink">
        <ArrowLeft size={17} />
        All gatherings
      </Link>
      <div className="pair">
        <div className="print">
          <Art
            id={e.art}
            alt={e.alt}
            sizes="(max-width:760px) 100vw,600px"
            eager
          />
        </div>
        <div>
          <div className="eyebrow">{e.kind} · Preview</div>
          <h1>{e.title}</h1>
          <p className="fact">
            <CalendarDays size={20} />
            {day(e.date, true)} · {e.time} CT
          </p>
          <p className="fact">
            <MapPin size={20} />
            {e.neighborhood}, Chicago
          </p>
          <p>{e.intro}</p>
          <RSVP event={e} />
        </div>
      </div>
      <section className="reading">
        <h2>What to expect</h2>
        <p>{e.details}</p>
        <h2>What to bring</h2>
        <p>{e.bring}</p>
        <p className="note">
          This is a sample gathering. The date and neighborhood are
          illustrative. No venue has been booked.
        </p>
      </section>
    </article>
  );
}

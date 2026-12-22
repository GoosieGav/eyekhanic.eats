import { gatherings, day } from "@/lib/content";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Art } from "./art";
export function Posters({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <div className="posters">
      {gatherings.map((event, i) => (
        <Link
          key={event.slug}
          className="poster"
          href={"/gatherings/" + event.slug}
        >
          <div className="print">
            <Art id={event.art} alt={event.alt} eager={detailed && i === 0} />
          </div>
          <div className="when">
            {day(event.date)} <span>•</span> {event.time}
          </div>
          <div className="between">
            <Heading>{event.title}</Heading>
            <ArrowUpRight size={25} />
          </div>
          <p className="place">
            <MapPin size={16} />
            {event.neighborhood}
          </p>
          {detailed && <p className="intro">{event.intro}</p>}
        </Link>
      ))}
    </div>
  );
}

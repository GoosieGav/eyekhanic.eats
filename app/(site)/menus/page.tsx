import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { MenuBook } from "./menu-book";
import "./menus.css";

export const metadata = {
  title: "Menus",
  description:
    "Revisit the dishes from Ramadan Nights in Pilsen and explore regional cooking in Pakistan.",
};

const readings = [
  {
    region: "Peshawar",
    dish: "Chapli kabab",
    copy: "You’ll find cooks frying these wide patties of seasoned minced meat across Peshawar. At Ramadan Nights in Chicago, a chapli kabob became the center of a breakfast sandwich.",
    source: "https://www.dawn.com/news/1196602/khybers-most-delicious-export",
  },
  {
    region: "Punjab",
    dish: "Sarson ka saag",
    copy: "Tender mustard greens cook down into a thick purée. Scoop it up with makai ki roti, a golden flatbread made with maize flour.",
    source: "https://www.dawn.com/news/1212555",
  },
  {
    region: "Sindh",
    dish: "Sindhi biryani",
    copy: "Dried plums give a sharp little surprise among the rice and spiced potatoes in food writer Bisma Tirmizi’s version of this biryani.",
    source: "https://www.dawn.com/news/1111584/food-stories-sindhi-biryani",
  },
];

export default function MenusPage() {
  return (
    <>
      <MenuBook />
      <section className="menu-readings">
        <div className="section wrap">
          <div>
            <h2>Journey to Pakistan</h2>
            <p>
              In 2023, a{" "}
              <Link href="/events/journey-to-pakistan">supper in Skokie</Link>{" "}
              explored Pakistan one region at a time. Inspired by that evening,
              here are three regional dishes to get to know through the pages of
              Pakistan’s <em>Dawn</em> newspaper.
            </p>
          </div>
          <div>
            {readings.map((item) => (
              <details key={item.region} name="readings">
                <summary>
                  {item.region}
                  <Plus aria-hidden="true" />
                </summary>
                <h3>{item.dish}</h3>
                <p>{item.copy}</p>
                <a className="text-link" href={item.source}>
                  Read more in Dawn{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

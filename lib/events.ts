import { ramadanDishes } from "./menu";
import type { Gathering, Guest } from "./types";
export const instagram = "https://www.instagram.com/eyekhanic.eats/";
export const press =
  "https://www.wttw.com/playlist/2026/03/18/ramadan-iftar-pop-meals";
export const historyEvents: Gathering[] = [
  {
    id: "nashta-e-nijaat",
    title: "Nashta-e-Nijaat",
    category: "Community",
    start: "2026-12-20T18:00:00Z",
    end: "2026-12-20T22:00:00Z",
    area: "Lombard",
    venue: "Cafe Bethak, 471 E Roosevelt Rd",
    description:
      "A Sunday afternoon for fans of Dar-e-Nijaat. Settle in for an episode, a drama-inspired menu, chai and trivia. There’s a prize for best costume.",
    menu: ["Drama-inspired nashta", "Chai"],
    image: "chai",
    published: true,
    capacity: 0,
    source: "https://www.tickettailor.com/events/eyekhaniceats/2580666",
  },
  {
    id: "friendsgiving",
    title: "Ludo Club Friendsgiving",
    category: "Game night",
    start: "2026-11-15T23:00:00Z",
    end: "2026-11-16T02:00:00Z",
    area: "Logan Square",
    venue: "Arwa Yemeni Coffee",
    description:
      "A Friendsgiving potluck over rounds of Ludo. Guests could bring a dish or contribute $15 to the shared meal.",
    menu: [],
    image: "gathering",
    published: true,
    capacity: 0,
    source: "https://partiful.com/e/v7WWjzqUmrdpC10NGFfF",
  },
  {
    id: "ramadan-nights",
    title: "Ramadan Nights",
    category: "Pop-up",
    start: "2026-03-08T02:30:00Z",
    area: "Pilsen",
    venue: "La Malinche",
    description:
      "An evening pop-up pairing South Asian and Latin flavors. Pilsen churros found their way into a bowl of halwa.",
    menu: ramadanDishes.map((dish) => dish.name),
    image: "kitchen",
    published: true,
    capacity: 0,
    source: press,
  },
  {
    id: "wobbly-pottery",
    title: "Wobbly Pottery × EyeKhanic Eats",
    category: "Pop-up",
    start: "2025-07-13T16:00:00Z",
    end: "2025-07-13T20:00:00Z",
    area: "Chicago",
    venue: "The Center of Order and Experimentation",
    collaborator: "Wobbly Pottery",
    description:
      "Ceramic food art, South Asian street food and baked goods shared the spotlight at this summer collaboration.",
    menu: [],
    image: "pottery",
    published: true,
    capacity: 0,
    source:
      "https://www.chicagoasiannetwork.com/event/wobbly-pottery-x-eyekhanic-eats-pop-up",
  },
  {
    id: "journey-to-pakistan",
    title: "Journey to Pakistan",
    category: "Supper club",
    start: "2023-08-27T23:30:00Z",
    end: "2023-08-28T01:30:00Z",
    area: "Skokie",
    venue: "Complimentary Cafe",
    collaborator: "Brown Girls Food Club",
    description:
      "A multicourse supper with Brown Girls Food Club exploring the regional cooking of Pakistan.",
    menu: [],
    image: "feast",
    published: true,
    capacity: 0,
    source: "https://www.tickettailor.com/events/eyekhaniceats/985732",
  },
];
export const tz = "America/Chicago";
export function date(
  iso: string,
  options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "numeric",
    year: "numeric",
  },
) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: tz }).format(
    new Date(iso),
  );
}
export function day(iso: string) {
  return new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: tz,
  }).format(new Date(iso));
}
export function time(e: Gathering) {
  const stamp = (s: string) => date(s, { hour: "numeric", minute: "2-digit" });
  return stamp(e.start) + (e.end ? " – " + stamp(e.end) : "") + " CT";
}
export function seats(e: Gathering, guests: Guest[]) {
  return Math.max(
    0,
    e.capacity -
      guests
        .filter((g) => g.eventId === e.id && g.status === "confirmed")
        .reduce((a, g) => a + g.quantity, 0),
  );
}
export function past(e: Gathering, now: number) {
  return Date.parse(e.end || e.start) < now;
}

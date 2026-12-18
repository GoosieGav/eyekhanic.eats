import type { Demo, Guest } from "./types";
export const categories = [
  "Appetizers",
  "Main dishes",
  "Side dishes",
  "Desserts",
  "Drinks",
  "Other",
];
const names = [
  "Ayla",
  "Rafi",
  "Maya",
  "Shan",
  "Iman",
  "Lara",
  "Raza",
  "Sam",
  "Nina",
];
const dishes = [
  "Vegetable samosas",
  "Chicken biryani",
  "Cucumber raita",
  "Kheer",
  "Mango lassi",
  "Mint chutney",
  "Aloo tikki",
  "Chana masala",
];
function guests(eventId: string, count: number): Guest[] {
  return names
    .slice(0, count)
    .map((name, i) => ({
      id: eventId + "-" + i,
      eventId,
      name: name + " Sample",
      email: name.toLowerCase() + "@example.com",
      quantity: (i % 2) + 1,
      dietary: i === 1 ? "Vegetarian guest" : "",
      access: "",
      status: "confirmed",
      seed: true,
      ...(eventId === "ludo-club"
        ? i === 8
          ? { contribution: true }
          : { dish: dishes[i], category: categories[i % 6] }
        : {}),
    }));
}
export const seed: Demo = {
  events: [
    {
      id: "ludo-club",
      title: "Ludo Club Potluck",
      category: "Game night",
      start: "2027-01-23T23:00:00Z",
      end: "2027-01-24T02:00:00Z",
      venue: "Demo café",
      area: "Logan Square",
      image: "gathering",
      description:
        "Bring a dish or chip in, then pick a color. We’ll teach the rules over chai before the first roll. Come solo or bring a teammate.",
      menu: ["Masala chai", "Cardamom biscuits"],
      capacity: 28,
      published: true,
      potluck: true,
      agenda: [
        "Meet your table and set out dishes",
        "Learn Ludo and play a first round",
        "Share the potluck and settle any rematches",
      ],
    },
    {
      id: "winter-table",
      title: "A Winter Supper",
      category: "Supper club",
      start: "2027-02-07T00:30:00Z",
      end: "2027-02-07T03:00:00Z",
      venue: "Demo dining room",
      area: "Skokie",
      image: "supper",
      description:
        "A long table, warm bread and a few family-style courses to pass around. Every seat in this sample supper is filled. Try joining the waitlist.",
      menu: ["Lentil soup", "Chicken karahi", "Naan", "Rice pudding"],
      capacity: 9,
      published: true,
    },
    {
      id: "clay-and-chai",
      title: "Clay & Chai",
      category: "Workshop",
      start: "2027-03-14T19:00:00Z",
      end: "2027-03-14T21:00:00Z",
      venue: "Demo studio",
      area: "Pilsen",
      image: "pottery",
      description:
        "Shape a little bowl by hand, then take a break with a cup of chai and something sweet. First-timers are welcome.",
      menu: ["Chai", "Gulab jamun"],
      capacity: 16,
      published: true,
      question: "Have you worked with clay before?",
    },
  ],
  guests: [
    ...guests("ludo-club", 9),
    ...guests("winter-table", 6),
    ...guests("clay-and-chai", 3),
  ],
  subscribers: ["mona@example.com", "jo@example.com"],
  saved: [],
  inquiries: [
    {
      id: "sample",
      name: "Al Sample",
      type: "Venue partnership",
      organization: "Example Studio",
      email: "al@example.com",
      message:
        "Would you like to plan a game night at our space in the spring?",
      date: "",
      attendance: "25",
      location: "Chicago",
    },
  ],
};

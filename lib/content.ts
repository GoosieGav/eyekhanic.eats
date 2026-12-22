export const instagram = "https://www.instagram.com/eyekhanic.co/";
export const gatherings = [
  {
    slug: "ludo-club",
    art: "ludo",
    title: "Ludo Club",
    kind: "Game night",
    date: "2027-01-23",
    time: "5 – 8 pm",
    neighborhood: "Logan Square",
    alt: "Four friends gathered around a colorful Ludo board",
    intro:
      "Pick a color and meet your teammates. We’ll teach the rules before the first roll, then switch tables between rounds.",
    details:
      "Bring a friend or join a table on your own. We’ll have boards, dice and a seat for first-time players. If you grew up with different house rules, we’d love to try them.",
    bring: "Just yourself. We’ll bring the games.",
  },
  {
    slug: "block-printing",
    art: "print",
    title: "Block Printing Circle",
    kind: "Workshop",
    date: "2027-02-06",
    time: "2 – 4 pm",
    neighborhood: "Pilsen",
    alt: "Hands pressing a carved floral block onto printed cloth",
    intro:
      "Try your hand at printing a repeating pattern on cotton. Start with a single carved block and build your design one impression at a time.",
    details:
      "We’ll look at how repeating shapes and borders come together in South Asian textiles. Pair up to test a pattern on scrap cloth, then make a small piece to take home.",
    bring:
      "Wear something that can get inky. Fabric, blocks and ink are provided.",
  },
  {
    slug: "mehfil",
    art: "songs",
    title: "A Night of Ghazals",
    kind: "Live music",
    date: "2027-02-20",
    time: "7 – 9 pm",
    neighborhood: "Albany Park",
    alt: "A singer and a musician performing beneath a crescent moon",
    intro:
      "An evening of poetry set to music. Settle in close for a small gathering of singers, instrumentalists and listeners.",
    details:
      "A ghazal is a poem told in couplets. We’ll share the stories and translations behind the verses between songs, so you can follow along in any language. Stay after the last song to meet the musicians.",
    bring:
      "Bring a favorite couplet if you’d like to share one. Listening is welcome, too.",
  },
];
export type Gathering = (typeof gatherings)[number];
export function day(date: string, full = false) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-US", {
    weekday: full ? "long" : "short",
    month: full ? "long" : "short",
    day: "numeric",
    year: full ? "numeric" : undefined,
    timeZone: "UTC",
  });
}
export const products = [
  {
    id: "tote",
    name: "Chicago Skyline Tote",
    color: "Natural canvas",
    price: 28,
    description:
      "A roomy everyday tote with our Chicago skyline and patchwork vessel. Long handles leave your hands free on the train or at a gathering.",
    sizes: [] as string[],
  },
  {
    id: "cap",
    name: "Patchwork Cap",
    color: "Midnight blue",
    price: 26,
    description:
      "A soft cotton cap with an embroidered eight-point flower pulled from the vessel pattern. An adjustable strap lets you find your fit.",
    sizes: [] as string[],
  },
  {
    id: "tee",
    name: "Collective Tee",
    color: "Madder red",
    price: 32,
    description:
      "A relaxed cotton crewneck with the EyeKhanic name and flower in warm cream. Choose your usual size for an easy fit.",
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
  },
];
export type Product = (typeof products)[number];

import { Photo } from "./photo";
export function Mark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 68 60"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 33Q33 2 64 33Q34 56 4 33ZM5 35Q14 53 34 53T63 35M25 56h18" />
      <circle cx="34" cy="31" r="10" />
      <circle cx="34" cy="31" r="5.5" fill="currentColor" stroke="none" />
      <circle cx="36" cy="29" r="1.8" fill="var(--wine)" stroke="none" />
      {[-60, -40, -20, 0, 20, 40, 60].map((angle, i) => (
        <path
          key={angle}
          transform={"rotate(" + angle + " 34 44)"}
          d={i % 2 ? "M34 4V12" : "M34 8v5"}
        />
      ))}
    </svg>
  );
}
export function Flower() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      className="flower"
      fill="currentColor"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + i * 30 + " 30 30)"}
          d="M30 24Q19 -1 30 1Q41 -1 30 24"
        />
      ))}
      <circle cx="30" cy="30" r="4" />
    </svg>
  );
}
export function Chai() {
  return (
    <svg
      viewBox="0 0 110 94"
      aria-hidden="true"
      className="chai"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 39C20 77 45 78 59 75Q82 73 85 39Q56 50 17 39ZM17 39Q44 28 85 39M85 43Q105 36 99 51Q96 59 79 61M26 70C-13 75 16 85 53 85S119 75 75 70M28 84Q42 93 75 84M40 29C44 22 29 18 39 9M53 28C61 17 42 17 54 3M66 28C75 22 61 18 68 12" />
      <path d="M18 45Q50 57 84 45M27 64Q51 73 75 65" strokeWidth="2" />
      <path
        d="M48 61Q46 52 51 52T54 61Q63 52 63 60Q60 66 51 66Q41 65 40 60Q40 54 48 61"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
function scallop(n: number, r: number, bump: number) {
  const xy = (i: number, rad: number) =>
    [
      50 + rad * Math.sin((i * 2 * Math.PI) / n),
      50 - rad * Math.cos((i * 2 * Math.PI) / n),
    ]
      .map((x) => x.toFixed(4))
      .join(" ");
  return (
    "M" +
    xy(-0.5, r) +
    Array.from(
      { length: n },
      (_, i) => "Q" + xy(i, r + bump) + " " + xy(i + 0.5, r),
    ).join("") +
    "Z"
  );
}
export function Seal() {
  return (
    <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
      <path d={scallop(26, 46, 8)} fill="currentColor" />
      <g
        fill="var(--wine)"
        fontSize="8.3"
        fontWeight="800"
        letterSpacing="1.05"
      >
        <defs>
          <path id="arc1" d="M13 51a37 37 0 0 1 74 0" />
          <path id="arc2" d="M7 49a43 43 0 0 0 86 0" />
        </defs>
        <text>
          <textPath href="#arc1" startOffset="50%" textAnchor="middle">
            PULL UP A CHAIR
          </textPath>
        </text>
        <text>
          <textPath href="#arc2" startOffset="50%" textAnchor="middle">
            ALL ARE WELCOME
          </textPath>
        </text>
        <path d="M10 45l1.5 4 4 1-4 1-1.5 4-1.5-4-4-1 4-1zM90 45l1.5 4 4 1-4 1-1.5 4-1.5-4-4-1 4-1z" />
      </g>
      <g transform="translate(21 20) scale(.58)" color="var(--wine)">
        <Chai />
      </g>
    </svg>
  );
}
export function HeroArt() {
  const path = scallop(12, 44.4, 11);
  return (
    <div className="portrait">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="frame">
        <defs>
          <clipPath id="arch" clipPathUnits="objectBoundingBox">
            <path transform="scale(.01)" d={path} />
          </clipPath>
        </defs>
        <path d={path} fill="none" stroke="currentColor" strokeWidth=".24" />
      </svg>
      <div className="portrait-inner">
        <Photo
          name="hero"
          priority
          sizes="(max-width: 700px) 88vw, (max-width: 1600px) 44vw, 680px"
        />
      </div>
      <Seal />
    </div>
  );
}

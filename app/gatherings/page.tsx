import { Posters } from "@/components/posters";
export const metadata = { title: "Gatherings" };
export default function Gatherings() {
  return (
    <section className="wrap inner">
      <div className="pagehead">
        <h1>Gatherings</h1>
        <p>
          Pick a night out or try something new. Come solo or bring a friend.
        </p>
      </div>
      <Posters detailed />
      <p className="note">
        Sample events in Chicago for 2027. All times are local. RSVPs are for
        demonstration only.
      </p>
    </section>
  );
}

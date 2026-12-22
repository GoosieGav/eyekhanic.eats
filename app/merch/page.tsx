import { Shop } from "@/components/shell";
export const metadata = { title: "Merch" };
export default function Merch() {
  return (
    <section className="wrap inner">
      <div className="pagehead">
        <h1>Merch</h1>
        <p>Our Chicago skyline and textile prints, made to carry and wear.</p>
      </div>
      <Shop />
      <p className="note">
        Concept collection with sample prices in USD. Checkout is a demo.
      </p>
    </section>
  );
}

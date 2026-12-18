import Link from "next/link";
import { Flower } from "@/components/art";
export default function Missing() {
  return (
    <main className="wrap section" style={{ color: "var(--wine)" }}>
      <div style={{ width: 64, marginBottom: 32 }}>
        <Flower />
      </div>
      <h1 className="page-title">This seat is empty.</h1>
      <p className="lead" style={{ marginBlock: 24 }}>
        We couldn’t find that page.
      </p>
      <Link className="btn" href="/events">
        Find a gathering
      </Link>
    </main>
  );
}

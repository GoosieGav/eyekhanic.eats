import Link from "next/link";
import { Flower } from "@/components/art";
export default function Missing() {
  return (
    <main className="wrap section">
      <Flower />
      <h1 className="page-title">This seat is empty.</h1>
      <p className="lead">We couldn’t find that page.</p>
      <br />
      <Link className="btn" href="/events">
        Find a gathering
      </Link>
    </main>
  );
}

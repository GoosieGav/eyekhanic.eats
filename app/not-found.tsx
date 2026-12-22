import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap inner centered">
      <h1>Page not found</h1>
      <p>We couldn’t find that link. You can still see what’s coming up.</p>
      <Link href="/gatherings" className="btn">
        Browse gatherings
      </Link>
    </section>
  );
}

"use client";
import Link from "next/link";
export default function ErrorView({ retry }: { retry: () => void }) {
  return (
    <main className="wrap section">
      <h1 className="page-title">Something went wrong.</h1>
      <p>Try loading the page again or return to the homepage.</p>
      <button className="btn" onClick={retry}>
        Try again
      </button>{" "}
      <Link href="/" className="text-link">
        Home
      </Link>
    </main>
  );
}

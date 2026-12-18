"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, Menu, Bookmark } from "lucide-react";
import { Mark, Flower } from "./art";
import { Modal } from "./ui";
import { instagram } from "@/lib/events";
import { useDemo } from "@/lib/store";
const navigation = {
  "/": "Home",
  "/events": "Gatherings",
  "/menus": "Menus",
  "/our-story": "Our Story",
  "/gallery": "Gallery",
};
function Logo() {
  return (
    <Link className="wordmark" href="/">
      <Mark />
      <span translate="no">EyeKhanic Eats</span>
    </Link>
  );
}
export function Header() {
  const [open, set] = useState(false);
  const path = usePathname();
  const { data } = useDemo();
  const links = Object.entries(navigation).map(([url, title]) => (
    <Link
      key={url}
      href={url}
      onClick={() => set(false)}
      aria-current={
        (url === "/" ? path === url : path.startsWith(url)) ? "page" : undefined
      }
    >
      {title}
    </Link>
  ));
  return (
    <header className="mast">
      <div className="wrap bar">
        <Logo />
        <nav>{links}</nav>
        <div className="row">
          <Link
            className="icon saved"
            href="/events?view=saved"
            aria-label="Saved gatherings"
          >
            <Bookmark
              size={21}
              fill={data.saved.length ? "currentColor" : "none"}
            />
          </Link>
          <Link href="/events" className="btn gold">
            Join the Table <ArrowUpRight size={19} />
          </Link>
          <button
            className="icon mobile-menu"
            onClick={() => set(true)}
            aria-label="Open navigation"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>
      <Modal
        title="EyeKhanic Eats"
        className="mobile-nav"
        open={open}
        onClose={() => set(false)}
      >
        <nav>
          {links}
          <Link href="/contact" onClick={() => set(false)}>
            Contact
          </Link>
          <Link href="/events?view=saved" onClick={() => set(false)}>
            Saved gatherings
          </Link>
        </nav>
      </Modal>
    </header>
  );
}
export function Footer() {
  const { update, data } = useDemo();
  const [status, set] = useState("");
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Flower />
            <h2>Save me a seat.</h2>
            <p>Get word of the next gathering.</p>
          </div>
          <form
            method="post"
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget;
              const email = String(new FormData(f).get("email"))
                .trim()
                .toLowerCase();
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                set("Enter a complete sample email.");
                return;
              }
              update((d) => ({
                ...d,
                subscribers: Array.from(new Set([...d.subscribers, email])),
              }));
              set(
                data.subscribers.includes(email)
                  ? "Already on the demo list."
                  : "You’re on the demo list. No email will be sent.",
              );
              f.reset();
            }}
          >
            <div className="row">
              <input
                type="email"
                name="email"
                aria-label="Sample email for updates"
                required
                maxLength={180}
                placeholder="Email address…"
                autoComplete="off"
              />
              <button
                type="submit"
                className="icon"
                aria-label="Join demo newsletter"
              >
                <ArrowRight />
              </button>
            </div>
            <small role="status">
              {status || "Demo only. Use a fictional email address."}
            </small>
          </form>
        </div>
        <div className="footer-base">
          <Logo />
          <Link href="/events?view=past">Archive</Link>
          <Link href="/faq">FAQ & privacy</Link>
          <Link href="/collaborate">Collaborate</Link>
          <Link href="/contact">Contact</Link>
          <a href={instagram}>
            Instagram <ArrowUpRight size={15} />
          </a>
        </div>
        <small>
          © 2026 ZAG Development · Unofficial website concept ·{" "}
          <Link href="/gallery">Illustrative photography</Link>
        </small>
      </div>
    </footer>
  );
}

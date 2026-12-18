import Link from "next/link";
import { instagram } from "@/lib/events";
import { Reset } from "./reset";
export const metadata = { title: "Questions and privacy" };
export default function Page() {
  return (
    <div className="wrap section faq">
      <h1 className="page-title">Before you join</h1>
      <details open>
        <summary>Is this an official booking site?</summary>
        <p>
          This is an unofficial website concept by ZAG Development. Only an
          organizer can confirm a booking. For real dates and availability,
          check <a href={instagram}>@eyekhanic.eats</a> or follow the organizer
          link in a listing.
        </p>
      </details>
      <details>
        <summary>Where do gatherings take place?</summary>
        <p>
          Each gathering has its own venue in or around Chicago. Check the date
          and address before you travel. All times are Central.
        </p>
      </details>
      <details>
        <summary>Can I see the menu first?</summary>
        <p>
          <Link href="/menus">Explore past dishes and demo menus.</Link> Food
          varies with each event. Ask the organizer about ingredients,
          allergies, cross-contact and accommodations before booking.
        </p>
      </details>
      <details>
        <summary>How do I try a potluck RSVP?</summary>
        <p>
          Visit the <Link href="/events/ludo-club">Ludo Club demo</Link>, choose
          a party size and add a sample dish or pledge. No payment is collected.
          Return to the same page in this browser to edit or cancel.
        </p>
      </details>
      <details>
        <summary>Can we plan something together?</summary>
        <p>
          Use the <Link href="/collaborate">collaboration preview</Link> to
          explore what a proposal might include. Reach out directly on Instagram
          to discuss an actual idea.
        </p>
      </details>
      <h2>Privacy in this demo</h2>
      <p>
        Use fictional information only. Reservations, requests, saved events,
        email signups and host changes stay in this browser’s local storage
        until you reset or clear site data. Anyone using this browser profile
        can view or export sample records. There is no host sign-in.
      </p>
      <p>
        Forms do not send email or collect payments. External sites, sharing and
        calendar apps have their own privacy policies. Downloaded tickets and
        CSV files stay on your device after a reset.
      </p>
      <Reset />
    </div>
  );
}

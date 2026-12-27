import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SiteIcon from "./SiteIcon";

const rows = [
  {
    label: "Rate",
    direct: "Our best rate, straight from reception, with no booking site fees added on top.",
    sites: "Service fees and markups can be added before you pay.",
  },
  {
    label: "Breakfast",
    direct: "Included in every room rate, every morning of your stay.",
    sites: "Often sold as an extra, or only on pricier rate plans.",
  },
  {
    label: "Check in",
    direct: "Early check in and late check out on request, subject to availability. Just ask.",
    sites: "Fixed times, and any change has to go through the booking site.",
  },
  {
    label: "Help during your stay",
    direct: "Message reception directly on WhatsApp, any time.",
    sites: "A call centre or in-app inbox that relays messages to the hotel.",
  },
  {
    label: "Cancellation",
    direct: "Free cancellation until 6:00 pm the day before arrival.",
    sites: "The booking site's own cancellation terms apply, which can be stricter.",
  },
] as const;

/** Why guests should book with the hotel directly instead of a booking site. */
export default function BookDirect() {
  return <section aria-labelledby="book-direct-title" className="px-[7%] py-16 sm:px-[6%] sm:py-20">
    <h2 id="book-direct-title" className="text-[42px] leading-[1.05] tracking-[-.01em] sm:text-[68px] font-semibold">Book direct,<br />skip the middleman.</h2>
    <p className="mt-5 max-w-xl text-sm leading-7 text-muted">The same room, booked with the people who will actually welcome you in Warri. Here is what changes when you book with Aurelia directly.</p>

    <div className="mt-10 grid gap-4 md:grid-cols-2">
      <div data-reveal="card" className="rounded-sm bg-forest p-6 text-white sm:p-8">
        <h3 className="text-2xl font-semibold">Booking direct with Aurelia</h3>
        <ul className="mt-6 space-y-5">
          {rows.map((row) => <li key={row.label} className="flex gap-3">
            <SiteIcon name="check" size={20} className="mt-0.5 text-[#8fd0a8]" />
            <p className="text-sm leading-6"><span className="font-medium">{row.label}.</span> <span className="text-white/80">{row.direct}</span></p>
          </li>)}
        </ul>
        <Link to="/#book"
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-white px-5 text-sm font-medium text-forest transition-colors hover:bg-sage">
          Check dates and book direct
        </Link>
      </div>

      <div data-reveal="card" style={{ "--reveal-delay": "140ms" } as CSSProperties} className="rounded-sm bg-sage/50 p-6 sm:p-8">
        <h3 className="text-2xl font-semibold">Booking through a booking site</h3>
        <ul className="mt-6 space-y-5">
          {rows.map((row) => <li key={row.label} className="flex gap-3">
            <SiteIcon name="cross" size={20} className="mt-0.5 text-muted" />
            <p className="text-sm leading-6"><span className="font-medium">{row.label}.</span> <span className="text-muted">{row.sites}</span></p>
          </li>)}
        </ul>
      </div>
    </div>
    <p className="mt-5 text-xs text-muted">Sample comparison for this concept website. Direct booking terms are listed on the policies page.</p>
  </section>;
}

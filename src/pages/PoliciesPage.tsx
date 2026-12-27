import type { CSSProperties } from "react";
import PageIntro from "../components/PageIntro";
import Button from "../components/Button";

const policies = [
  ["Check in and check out", "Check in is from 2:00 pm and check out is by 12:00 noon. Early check in and late check out are available on request, subject to room availability; a fee may apply for late check out after 2:00 pm. Please bring a valid ID when you arrive."],
  ["Rates and breakfast", "Sample nightly rates: Standard Room ₦45,000, Deluxe Room ₦75,000, Executive Suite ₦120,000. Breakfast, free Wi-Fi, 24/7 power and secure parking are included in every rate."],
  ["Payment", "Bookings are confirmed on WhatsApp. Payment is by bank transfer or POS at the hotel. A deposit may be requested to hold a room during busy periods; reception will confirm the amount before you pay."],
  ["Cancellation", "Free cancellation until 6:00 pm the day before arrival. Cancellations after that are charged the first night, and so are guests who do not arrive. Date changes are free up to 24 hours before arrival, subject to availability."],
  ["Families and extra guests", "Standard and Deluxe Rooms sleep up to two guests. The Executive Suite sleeps up to four. Extra beds and cots are available on request; ask reception on WhatsApp for current charges."],
  ["Power, Wi-Fi and parking", "The hotel runs on generator and inverter backup for 24/7 power. Free Wi-Fi is available in all rooms. Parking is gated and guarded inside the compound."],
  ["Airport pickup and laundry", "Airport pickup and laundry returned the same day are available on request. Share your flight details or laundry needs on WhatsApp and reception will confirm charges."],
  ["Privacy on this sample site", "The enquiry form opens WhatsApp with your details filled in; nothing is stored on this website. External photo and map services receive requests when their content loads."],
];

export default function PoliciesPage() {
  return <><PageIntro title="Check in, cancellation & hotel policies." description="Sample hotel policies for Aurelia in Warri: check in and check out times, payment, cancellation and what is included in the rate." /><section className="grid gap-12 px-[7%] pb-20 sm:px-[6%] md:grid-cols-[.7fr_1.3fr]"><div><h2 className="text-[34px] tracking-[-.01em] font-semibold">Before you arrive.</h2><p className="mt-5 mb-7 text-sm leading-7 text-muted">Questions about your stay? Message reception on WhatsApp.</p><div className="flex flex-wrap gap-3"><Button href="/contact">Contact &amp; directions</Button></div></div><div className="space-y-4">{policies.map(([title, text], index) => <details key={title} data-reveal="card" style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties} className="rounded-sm bg-sage/50 p-6"><summary className="min-h-6 text-lg font-medium">{title}</summary><p className="mt-4 text-sm leading-7 text-muted">{text}</p></details>)}</div></section></>;
}

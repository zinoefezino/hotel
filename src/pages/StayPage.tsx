import type { CSSProperties } from "react";
import { useSearchParams } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import StayPlanner from "../components/StayPlanner";
import { rooms } from "../data/hotel";

const questions = [
  { question: "How do I choose the right room?", answer: "The Standard Room (₦45,000) and Deluxe Room (₦75,000) each sleep up to two guests. The Executive Suite (₦120,000) has two bedrooms for up to four guests. Breakfast is included with every room." },
  { question: "What is included in the rate?", answer: "Breakfast, free Wi-Fi, 24/7 power and secure parking are included in every sample nightly rate. Laundry, airport pickup and restaurant meals beyond breakfast are charged separately." },
  { question: "Does this confirm a reservation?", answer: "No. The planner shows a sample total in naira. Send the enquiry on WhatsApp and reception confirms availability and how to pay by transfer or POS." },
  { question: "What is the cancellation policy?", answer: "Sample terms: free cancellation until 6:00 pm the day before arrival. Later cancellations and no-shows are charged the first night. See the policies page for full sample terms." },
];

export default function StayPage() {
  const [params] = useSearchParams();
  const selected = rooms.find((room) => room.id === params.get("room"))?.id ?? "standard";
  return <>
    <PageIntro title="Plan your stay in Warri." description="Choose your room, dates and guests to see a sample total in naira. Breakfast is included in every rate." />
    <section aria-label="Plan a hotel stay" className="px-[7%] pb-16 text-center sm:px-[6%]"><div className="mb-8 grid gap-4 text-left sm:grid-cols-3"><div data-reveal="card" style={{ "--reveal-delay": "0ms" } as CSSProperties} className="rounded-sm bg-sage/60 p-5"><h2 className="font-semibold text-[22px] leading-tight">Choose your stay</h2><p className="mt-2 text-sm text-muted">Select dates, guests and a room.</p></div><div data-reveal="card" style={{ "--reveal-delay": "120ms" } as CSSProperties} className="rounded-sm bg-sage/40 p-5"><h2 className="font-semibold text-[22px] leading-tight">Review the total</h2><p className="mt-2 text-sm text-muted">See the nightly rate and sample subtotal.</p></div><div data-reveal="card" style={{ "--reveal-delay": "240ms" } as CSSProperties} className="rounded-sm bg-sage/20 p-5"><h2 className="font-semibold text-[22px] leading-tight">Send on WhatsApp</h2><p className="mt-2 text-sm text-muted">Reception confirms availability and payment.</p></div></div><StayPlanner key={selected} initialRoom={selected} /></section>
    <section className="grid gap-10 bg-sage px-[7%] py-16 sm:px-[6%] md:grid-cols-[1fr_1.5fr]">
      <div><h2 className="text-[42px] font-semibold tracking-[-.01em]">Booking questions.</h2><p className="mt-5 text-sm leading-6 text-muted">Rates, breakfast, payment and cancellation — answered before you book.</p></div>
      <div>{questions.map((item) => <details key={item.question} className="py-5"><summary className="text-base font-medium">{item.question}</summary><p className="mt-4 pr-5 text-sm leading-7 text-muted">{item.answer}</p></details>)}</div>
    </section>
  </>;
}

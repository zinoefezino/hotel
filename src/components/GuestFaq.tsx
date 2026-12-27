import type { CSSProperties } from "react";
import Button from "./Button";

const questions = [
  {
    question: "What time can I check in?",
    answer: "Check in is from 2:00 pm and check out is by 12:00 noon. Arriving earlier or leaving later is possible on request when a room is free. Bring a valid ID when you arrive.",
  },
  {
    question: "Will there be power through the night?",
    answer: "Yes. Aurelia runs on generator and inverter backup, so air conditioning, hot showers and internet in your room keep working through the night in Warri.",
  },
  {
    question: "Where do I park my car?",
    answer: "Parking is inside the hotel compound, gated and guarded, and it is included in every room rate. Tell reception if you are arriving with more than one car.",
  },
  {
    question: "What if my plans change?",
    answer: "Sample terms give free cancellation until 6:00 pm on the day before arrival, and date changes are free up to 24 hours before arrival when rooms are available. Payment is by bank transfer or POS at the hotel.",
  },
  {
    question: "Can the hotel pick me up from the airport?",
    answer: "Yes. Airport pickup from Osubi and local trips around Warri and Effurun can be arranged at reception. Share your flight details before you travel and the driver will be waiting.",
  },
] as const;

/** The questions guests ask before booking, answered on the homepage. */
export default function GuestFaq() {
  return <section aria-labelledby="guest-faq-title" className="bg-sage/50 px-[7%] py-16 sm:px-[6%] sm:py-20">
    <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-16">
      <div>
        <div className="flex flex-wrap items-center gap-4">
          <h2 id="guest-faq-title" className="text-[42px] leading-[1.05] tracking-[-.01em] sm:text-[68px] font-semibold">Before<br />you book</h2>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">Sample answers</span>
        </div>
        <p className="mt-6 max-w-md text-sm leading-7 text-muted">Check in times, power, parking and cancellation, answered plainly so you can book your Warri stay with confidence.</p>
        <Button href="/policies" variant="light" icon="none" className="mt-8">Read hotel policies</Button>
      </div>
      <div className="space-y-4">
        {questions.map((item, index) => <details key={item.question} data-reveal="card" style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties} className="rounded-sm bg-white p-6 hover:shadow-[0_18px_36px_-22px_rgba(38,60,50,0.35)]">
          <summary className="min-h-6 cursor-pointer text-lg font-medium">{item.question}</summary>
          <p className="mt-4 text-sm leading-7 text-muted">{item.answer}</p>
        </details>)}
      </div>
    </div>
  </section>;
}

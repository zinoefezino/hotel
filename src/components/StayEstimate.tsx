import { formatMoney, sampleWhatsAppMessage, whatsappUrl } from "../data/hotel";
import Button from "./Button";

export type Estimate = { nights: number; total: number; name: string; guests: number; arrival: string; departure: string; rate: number };
export default function StayEstimate({ estimate }: { estimate: Estimate }) {
  const message = `${sampleWhatsAppMessage}\n\nSample enquiry details:\nRoom: ${estimate.name}\nGuests: ${estimate.guests}\nCheck-in: ${estimate.arrival}\nCheck-out: ${estimate.departure}\nSample total: ${formatMoney(estimate.total)} for ${estimate.nights} nights, breakfast included.`;
  const date = (value: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value + "T00:00:00Z"));
  return <div className="mt-7 grid gap-8 rounded-sm bg-sage/60 p-6 text-left sm:p-8 md:grid-cols-2">
    <div><h3 className="text-[34px] tracking-[-.01em] font-semibold">Your sample stay total.</h3><p className="mt-5 text-xl">{estimate.name}</p><p className="mt-2 text-sm leading-6 text-muted">{date(estimate.arrival)} – {date(estimate.departure)}<br />{estimate.nights} nights · {estimate.guests} guests</p></div>
    <div><dl className="space-y-3 text-sm"><div className="flex justify-between gap-4"><dt>{formatMoney(estimate.rate)} × {estimate.nights} nights</dt><dd>{formatMoney(estimate.total)}</dd></div><div className="flex justify-between gap-4 text-muted"><dt>Breakfast</dt><dd>Included</dd></div><div className="flex justify-between gap-4 pt-3 text-xl"><dt>Room subtotal</dt><dd className="font-medium">{formatMoney(estimate.total)}</dd></div></dl><p className="mt-5 text-xs leading-6 text-muted">Sample estimate in naira. Availability is confirmed on WhatsApp; no room is reserved and no payment is taken here.</p><div className="mt-6 flex flex-wrap gap-3"><Button href={whatsappUrl(message)} target="_blank" rel="noreferrer" icon="whatsapp">Send enquiry on WhatsApp</Button><Button href={`/contact?topic=Planning%20a%20stay&message=${encodeURIComponent(message)}`} variant="outline-dark" icon="none">Use the enquiry form</Button></div></div>
  </div>;
}

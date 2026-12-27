import { useState } from "react";
import { rooms, formatMoney, sampleWhatsAppMessage, whatsappUrl } from "../data/hotel";
import SiteIcon from "./SiteIcon";

const labelStyle = "min-w-0 text-sm text-white/85";
const fieldStyle = "mt-2 block min-h-12 w-full min-w-0 max-w-full rounded-sm border border-white/25 bg-white px-3 text-sm text-forest";

function toISODate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

function prettyDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}

/**
 * Hero booking bar: pick dates, guests and a room, see the estimated total,
 * then send the whole enquiry to reception on WhatsApp.
 */
export default function BookingBar() {
  const today = toISODate(new Date());
  const [checkIn, setCheckIn] = useState(() => addDays(today, 1));
  const [checkOut, setCheckOut] = useState(() => addDays(today, 2));
  const [guests, setGuests] = useState(2);
  const [roomId, setRoomId] = useState<string>(rooms[0].id);

  const room = rooms.find((item) => item.id === roomId) ?? rooms[0];
  const nights = Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86400000);
  const total = nights > 0 ? nights * room.rate : 0;

  const error = !checkIn || !checkOut
    ? "Choose a check-in and a check-out date."
    : checkIn < today
      ? "Check-in can't be in the past — pick a date from today onwards."
      : nights <= 0
        ? "Check-out must be after check-in — add at least one night."
        : guests > room.capacity
          ? `The ${room.name} sleeps ${room.capacity}. For ${guests} guests, choose the Executive Suite.`
          : "";

  const message = `${sampleWhatsAppMessage}\n\nBooking enquiry:\nCheck-in: ${prettyDate(checkIn)}\nCheck-out: ${prettyDate(checkOut)}\nGuests: ${guests}\nRoom: ${room.name} (${formatMoney(room.rate)}/night)\nNights: ${nights}\nEstimated total: ${formatMoney(total)}, breakfast included.\n\nPlease confirm availability.`;

  return <section id="book" aria-labelledby="booking-bar-title" className="scroll-mt-24 px-[7%] pt-10 sm:px-[6%] sm:pt-14">
    <div data-reveal="section" className="rounded-sm bg-forest p-5 text-white sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="booking-bar-title" className="text-[28px] font-semibold tracking-[-.01em] sm:text-[34px]">Check your dates</h2>
        <p className="text-sm text-white/75">Breakfast included in every rate</p>
      </div>
      <div className="mt-6 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.7fr_1.2fr_auto]">
        <label className={labelStyle}>Check-in
          <input type="date" value={checkIn} min={today} onChange={(event) => setCheckIn(event.target.value)} className={fieldStyle} />
        </label>
        <label className={labelStyle}>Check-out
          <input type="date" value={checkOut} min={checkIn ? addDays(checkIn, 1) : today} onChange={(event) => setCheckOut(event.target.value)} className={fieldStyle} />
        </label>
        <label className={labelStyle}>Guests
          <select value={guests} onChange={(event) => setGuests(Number(event.target.value))} className={fieldStyle}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
          </select>
        </label>
        <label className={`${labelStyle} sm:col-span-2 lg:col-span-1`}>Room type
          <select value={roomId} onChange={(event) => setRoomId(event.target.value)} className={fieldStyle}>
            {rooms.map((item) => <option key={item.id} value={item.id}>{item.name} — {formatMoney(item.rate)}/night</option>)}
          </select>
        </label>
        {error
          ? <span aria-disabled="true" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-6 text-center sm:col-span-2 lg:col-span-1 text-sm font-medium text-white/70">
              <SiteIcon name="whatsapp" size={18} />Send enquiry on WhatsApp
            </span>
          : <a href={whatsappUrl(message)} target="_blank" rel="noreferrer"
              className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-[#1faa55] bg-[#1faa55] px-6 text-center text-sm font-medium text-white transition-colors hover:border-[#178a44] hover:bg-[#178a44] sm:col-span-2 lg:col-span-1">
              <SiteIcon name="whatsapp" size={18} />Send enquiry on WhatsApp
            </a>}
      </div>
      <div aria-live="polite" className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
        {error
          ? <p role="alert" className="text-[#f3c1b8]">{error}</p>
          : <p><span className="text-xl font-medium">{formatMoney(total)}</span> <span className="text-white/75">estimated total · {nights} {nights === 1 ? "night" : "nights"} in the {room.name} · breakfast included</span></p>}
        <p className="text-xs text-white/60">Estimated total — reception confirms availability on WhatsApp. No payment taken here.</p>
      </div>
    </div>
  </section>;
}

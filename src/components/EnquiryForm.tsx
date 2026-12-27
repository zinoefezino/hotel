import { useState, type SubmitEvent } from "react";
import Button from "./Button";
import { rooms, sampleWhatsAppMessage, whatsappUrl } from "../data/hotel";

const inputStyle = "mt-2 min-h-12 w-full rounded-sm border border-forest/20 bg-white px-4 py-3 text-sm";
const topics = ["Planning a stay", "Dining", "Wellness", "Local experiences", "Accessibility", "Something else"];

export default function EnquiryForm({ initialTopic = "Planning a stay", initialMessage = "" }: { initialTopic?: string; initialMessage?: string }) {
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = get("name");
    const phone = get("phone");
    const topic = get("topic");
    const roomId = get("room");
    const checkIn = get("checkIn");
    const checkOut = get("checkOut");
    const guests = get("guests");
    const message = get("message");
    if (!name || !phone) { setError("Add your name and WhatsApp number so reception can reply."); return; }
    if ((checkIn && !checkOut) || (!checkIn && checkOut) || (checkIn && checkOut && checkOut <= checkIn)) {
      setError("Choose a check-in date and a later check-out date, or leave both blank."); return;
    }
    if (!message && !checkIn) { setError("Add a short message, or choose your dates."); return; }
    setError("");
    const room = rooms.find((item) => item.id === roomId);
    const lines = [
      sampleWhatsAppMessage,
      "",
      "Sample enquiry details:",
      `Name: ${name}`,
      `WhatsApp: ${phone}`,
      `Topic: ${topic}`,
      room ? `Room: ${room.name}` : "",
      checkIn ? `Check-in: ${checkIn}` : "",
      checkOut ? `Check-out: ${checkOut}` : "",
      guests ? `Guests: ${guests}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);
    const url = whatsappUrl(lines.join("\n"));
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return <div>
    <h2 className="text-[42px] tracking-[-.01em] font-semibold">Send an enquiry on WhatsApp.</h2>
    <p id="enquiry-note" className="mt-4 mb-7 max-w-xl text-sm leading-7 text-muted">Fill in your details and dates, then send — the form opens WhatsApp with your enquiry ready to go. Nothing is stored on this website.</p>
    <form aria-label="WhatsApp enquiry form" aria-describedby="enquiry-note" onSubmit={submit} onInput={() => { setSentUrl(""); setError(""); }} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm">Your name<input required name="name" autoComplete="name" maxLength={100} className={inputStyle} /></label>
      <label className="text-sm">WhatsApp number<input required type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+234 ..." className={inputStyle} /></label>
      <label className="text-sm">How can we help?<select name="topic" defaultValue={topics.includes(initialTopic) ? initialTopic : topics[0]} className={inputStyle}>{topics.map(topic => <option key={topic}>{topic}</option>)}</select></label>
      <label className="text-sm">Room<select name="room" defaultValue="" className={inputStyle}><option value="">Not sure yet</option>{rooms.map(room => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label className="text-sm">Check-in date<input type="date" name="checkIn" className={inputStyle} /></label>
      <label className="text-sm">Check-out date<input type="date" name="checkOut" className={inputStyle} /></label>
      <label className="text-sm sm:col-span-2">Guests<select name="guests" defaultValue="2" className={inputStyle}>{[1,2,3,4].map(n => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}</select></label>
      <label className="text-sm sm:col-span-2">Your message<textarea name="message" maxLength={3000} defaultValue={initialMessage} rows={5} className={inputStyle} /></label>
      <div className="sm:col-span-2"><Button type="submit" icon="whatsapp">Send via WhatsApp</Button></div>
    </form>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    {sentUrl && <div role="status" className="mt-7 rounded-sm bg-sage p-6"><h3 className="text-[28px] tracking-[-.01em] font-semibold">Opening WhatsApp…</h3><p className="mt-2 text-sm leading-6">Your enquiry is filled in and ready to send. If WhatsApp did not open, <a href={sentUrl} target="_blank" rel="noreferrer" className="font-medium underline">tap here to send it</a>.</p></div>}
  </div>;
}

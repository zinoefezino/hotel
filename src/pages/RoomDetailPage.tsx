import type { CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { rooms, formatMoney, sampleWhatsAppMessage, whatsappUrl } from "../data/hotel";
import RoomGallery from "../components/RoomGallery";
import Button from "../components/Button";
import NotFoundPage from "./NotFoundPage";

export default function RoomDetailPage() {
  const { roomId } = useParams();
  const room = rooms.find((item) => item.id === roomId);
  if (!room) return <NotFoundPage />;
  return <>
    <div className="px-[7%] pt-8 pb-10 sm:px-[6%]">
      <Link to="/rooms" className="text-sm  ">Back to rooms & suites</Link>
      <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div><h1 className="text-[clamp(53.8px,7.8vw,107.5px)] leading-[1.05] font-semibold tracking-[-.01em]">{room.name}</h1></div>
        <p className="text-sm text-muted">{room.details}</p>
      </div>
    </div>
    <RoomGallery key={room.id} room={room} />
    <section className="grid gap-12 px-[7%] py-16 sm:px-[6%] lg:grid-cols-[1.5fr_1fr] lg:gap-24">
      <div>
        <h2 className="text-[34px] font-semibold tracking-[-.01em]">About this room.</h2>
        <p className="mt-5 max-w-2xl leading-7 text-muted">{room.description}</p>
        <h3 className="mt-10 text-2xl font-semibold">Inside your room</h3>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">{room.amenities.map((amenity, index) => <li key={amenity} data-reveal="card" style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties} className="my-1 rounded-sm bg-sage/40 px-4 py-4 text-sm">{amenity}</li>)}</ul>
      </div>
      <aside data-reveal="card" className="h-fit rounded-sm bg-sage/60 p-7 lg:sticky lg:top-28">
        
        <p><span className="text-4xl tracking-tight">{formatMoney(room.rate)}</span><span className="text-sm text-muted"> / night</span></p>
        <p className="mt-4 mb-7 text-sm text-muted">For up to {room.capacity} guests · Breakfast included</p>
        <Button href={whatsappUrl(`${sampleWhatsAppMessage}\n\nRoom I am looking at: ${room.name} (${formatMoney(room.rate)}/night)`)} target="_blank" rel="noreferrer" icon="whatsapp" aria-label={`Book the ${room.name} on WhatsApp`} className="w-full">Book this room</Button>
        <Button href={`/stay?room=${room.id}`} variant="outline-dark" icon="calendar" className="mt-3 w-full">Check dates &amp; total</Button>
        <p className="mt-5 text-xs leading-5 text-muted">Sample nightly rate in naira. Availability is confirmed on WhatsApp.</p>
      </aside>
    </section>
    <section className="px-[7%] pb-20 sm:px-[6%]"><div data-reveal="section" className="flex flex-col justify-between gap-5 rounded-sm bg-forest p-8 text-white sm:flex-row sm:items-center"><div><h2 className="text-[34px] tracking-[-.01em] font-semibold">Check in, cancellation &amp; policies.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/75">Check in from 2:00 pm, check out by 12:00 noon. Read the sample booking and cancellation terms before you book.</p></div><Button href="/policies" variant="light" icon="none">Hotel policies</Button></div></section>
  </>;
}





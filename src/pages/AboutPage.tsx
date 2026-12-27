import type { CSSProperties } from "react";
import PageIntro from "../components/PageIntro";
import HotelPhoto from "../components/HotelPhoto";
import Button from "../components/Button";
import { photos, whatsappUrl } from "../data/hotel";

export default function AboutPage() {
  return <>
    <PageIntro title="About Aurelia Hotel, Warri." description="A sample hotel in GRA, Warri, Delta State — comfortable rooms, steady power and warm service for business trips, family visits and weekends away." />
    <div className="grid items-center gap-9 px-[7%] pb-20 sm:px-[6%] md:grid-cols-[1.2fr_1fr] md:gap-16">
      <HotelPhoto reveal photo={photos.standard} alt="A welcoming hotel bedroom with soft white linens" priority className="h-[380px] sm:h-[540px]" sizes="(min-width: 768px) 50vw, 90vw" />
      <div><h2 className="text-[42px] leading-tight tracking-[-.01em] sm:text-[56px] font-semibold">Comfortable rooms.<br />Steady power.</h2><p className="mt-6 text-sm leading-7 text-muted">Standard, deluxe and executive suite rooms from ₦45,000 a night, with breakfast included in every rate. Air conditioning, free Wi-Fi and hot showers in every room.</p><p className="mt-5 text-sm leading-7 text-muted">Stay for one night of work in Warri or settle in for a family weekend. Reception is reachable on WhatsApp before, during and after your stay.</p><Button href="/rooms" className="mt-8">See rooms &amp; rates</Button></div>
    </div>
    <section className="bg-sage/50 px-[7%] py-16 sm:px-[6%]"><h2 className="text-[42px] tracking-[-.01em] font-semibold">What guests can count on.</h2><div className="mt-10 grid gap-9 md:grid-cols-3">{[
      ["24/7 power & Wi-Fi", "Generator and inverter backup keeps rooms cool all night, and free Wi-Fi covers work calls and streaming."],
      ["Breakfast & restaurant", "Breakfast is included in every rate. The restaurant serves Nigerian and continental lunch and dinner daily."],
      ["Secure parking & pickup", "Gated, guarded parking inside the compound, plus airport pickup arranged on request."],
    ].map(([title, text], index) => <article key={title} data-reveal="card" style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}><h3 className="text-[28px] tracking-[-.01em] font-semibold">{title}</h3><p className="mt-4 text-sm leading-7 text-muted">{text}</p></article>)}</div></section>
    <section className="grid gap-9 px-[7%] py-20 sm:px-[6%] md:grid-cols-2"><div><h2 className="text-[42px] tracking-[-.01em] font-semibold">Find us in GRA, Warri.</h2><p className="mt-5 max-w-md text-sm leading-7 text-muted">See the map, contact details and directions for Aurelia Hotel in GRA, Warri, Delta State.</p><Button href="/contact" variant="outline-dark" icon="local" className="mt-7">Contact &amp; directions</Button></div><div data-reveal="card" className="rounded-sm bg-forest p-8 text-white"><h3 className="text-[28px] tracking-[-.01em] font-semibold">A sample hotel website.</h3><p className="mt-5 text-sm leading-7 text-white/80">Aurelia is a sample website by Zee Web Studio, built to show what a hotel website can do: rooms and rates in naira, WhatsApp booking enquiries, amenities, policies and directions. Rates, photos and guest stories are samples.</p><div className="mt-6 flex flex-wrap gap-3"><Button href={whatsappUrl()} target="_blank" rel="noreferrer" variant="light" icon="whatsapp">I want a website like this</Button><Button href="/policies" variant="outline" icon="none">Hotel policies</Button></div></div></section>
  </>;
}

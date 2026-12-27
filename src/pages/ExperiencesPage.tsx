import { useState } from "react";
import { experiences, sampleWhatsAppMessage, whatsappUrl } from "../data/hotel";
import PageIntro from "../components/PageIntro";
import HotelPhoto from "../components/HotelPhoto";
import Button from "../components/Button";

export default function ExperiencesPage() {
  const [active, setActive] = useState(0);
  const current = experiences[active];
  return <>
    <PageIntro title="Restaurant, pool & getting around Warri." description="Breakfast included with every room, a restaurant and pool on site, and airport pickup arranged at reception." />
    <section className="px-[7%] pb-20 sm:px-[6%]">
      <div className="mb-8 flex flex-wrap gap-3" aria-label="Choose an experience">{experiences.map((experience,index) => <button key={experience.shortLabel} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 rounded-full px-6 py-3 text-sm ${active === index ? "bg-forest text-white" : "bg-sage/60 hover:bg-sage"}`}>{experience.shortLabel}</button>)}</div>
      <div className="grid overflow-hidden bg-sage/50 lg:grid-cols-[1.2fr_1fr]">
        <HotelPhoto key={current.image} photo={current.image} alt={current.alt} priority className="h-[320px] sm:h-[460px] lg:h-full lg:min-h-[560px]" sizes="(min-width: 1024px) 55vw, 90vw" />
        <div className="p-7 sm:p-12" aria-live="polite"><h2 className="text-4xl leading-tight tracking-[-.04em] sm:text-5xl">{current.title}</h2><p className="mt-6 text-sm leading-7 text-muted">{current.detail}</p><p className="mt-6 text-sm font-medium">{current.note}</p><details className="mt-8 rounded-sm bg-white p-5"><summary className="text-sm font-medium">Good to know</summary><p className="mt-3 text-sm leading-7 text-muted">Breakfast is included in every room rate and served each morning. Airport pickup and laundry are available on request — ask reception on WhatsApp for current charges.</p></details><div className="mt-8 flex flex-wrap gap-3"><Button href={whatsappUrl(`${sampleWhatsAppMessage}\n\nI am asking about: ${current.shortLabel}`)} target="_blank" rel="noreferrer">Ask on WhatsApp</Button><Button href={`/contact?topic=${encodeURIComponent(current.shortLabel === "Restaurant & breakfast" ? "Dining" : current.shortLabel === "Pool & relaxation" ? "Wellness" : "Local experiences")}`} variant="light">Use the enquiry form</Button></div></div>
      </div>
    </section>
    <section className="flex flex-col justify-between gap-7 bg-forest px-[7%] py-16 text-white sm:px-[6%] md:flex-row md:items-center"><div><h2 className="text-4xl tracking-tight">Find us in GRA, Warri.</h2><p className="mt-4 text-sm text-white/75">See the map, contact details and directions before you travel.</p></div><Button href="/contact" variant="light">Contact &amp; directions</Button></section>
  </>;
}

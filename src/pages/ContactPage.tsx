import { useSearchParams } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import LocationMap from "../components/LocationMap";
import EnquiryForm from "../components/EnquiryForm";
import Button from "../components/Button";
import { hotel, whatsappUrl } from "../data/hotel";

export default function ContactPage() {
  const [params] = useSearchParams();
  const topic = params.get("topic") ?? "Planning a stay";
  const message = (params.get("message") ?? "").slice(0,3000);
  return <>
    <PageIntro title="Contact Aurelia in Warri." description="Aurelia Hotel, GRA, Warri, Delta State. Call or WhatsApp reception, or send an enquiry with your dates below." />
    <LocationMap />
    <section className="grid gap-12 px-[7%] py-16 sm:px-[6%] sm:py-24 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
      <aside><h2 className="text-3xl tracking-tight">Contact &amp; directions.</h2><div className="mt-7 space-y-7 text-sm leading-7 text-muted">
        <div><h3 className="mb-2 text-lg font-medium text-forest">Visit</h3><p>Aurelia Hotel, {hotel.address}. Secure parking is available inside the compound.</p></div>
        <div><h3 className="mb-2 text-lg font-medium text-forest">Call or WhatsApp</h3><p><a href={hotel.phoneHref} className="font-medium text-forest">{hotel.phoneDisplay}</a><br /><a href={`mailto:${hotel.email}`} className="font-medium text-forest">{hotel.email}</a></p><Button href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-3">Chat on WhatsApp</Button></div>
        <div><h3 className="mb-2 text-lg font-medium text-forest">Airport pickup</h3><p>Flying in? Share your flight details on WhatsApp and reception can arrange pickup and local trips around Warri and Effurun.</p></div>
        <div><h3 className="mb-2 text-lg font-medium text-forest">Before you arrive</h3><p>Check-in is from 2:00 pm and check-out is by 12:00 noon. Early check-in and late check-out are available on request, subject to availability.</p></div>
      </div><Button href="/policies" className="mt-8">Hotel policies</Button></aside>
      <EnquiryForm key={topic + message} initialTopic={topic} initialMessage={message} />
    </section>
  </>;
}

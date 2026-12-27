import HotelPhoto from "./HotelPhoto";
import { photos } from "../data/hotel";
import { useScrollHeadline } from "../hooks/useScrollHeadline";
import Button from "./Button";

const headline = "max-w-6xl text-[clamp(67.2px,17.9vw,112px)] leading-[.98] font-semibold tracking-[-.01em] sm:text-[clamp(98.6px,13.2vw,201.6px)]";

export default function HeroScroll() {
  const { trackRef, stickyRef } = useScrollHeadline();
  return <section ref={trackRef} aria-label="Welcome to Aurelia" className="relative mx-2.5 h-[calc(max(620px,100svh-72px)+100svh)] text-white [--first-opacity:1] [--first-y:0px] [--second-opacity:0] [--second-y:65px] sm:mx-5 sm:h-[calc(max(600px,100svh-84px)+100svh)]">
    <div ref={stickyRef} className="sticky top-0 isolate grid h-[max(620px,calc(100svh-72px))] items-center overflow-hidden px-[6%] sm:h-[max(600px,calc(100svh-84px))]">
      <HotelPhoto photo={photos.hero} alt="Palm trees and a swimming pool at a hotel in Warri" priority sizes="(max-width: 639px) 1200px, 100vw" className="hero-photo absolute inset-0 -z-20 size-full" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 to-black/30" />
      <div data-scene="first" className="text-center col-start-1 row-start-1 translate-y-(--first-y) opacity-(--first-opacity) motion-reduce:translate-y-0">
        <h1 className={`${headline} mx-auto`}>Stay somewhere<br className="hidden sm:block" /> you feel.</h1>
        <p className="mt-6 text-sm font-medium tracking-wide text-white/90 sm:text-base">Aurelia Hotel · GRA, Warri, Delta State</p>

      </div>
      <div data-scene="second" aria-hidden="true" inert className="col-start-1 row-start-1 translate-y-(--second-y) opacity-(--second-opacity) motion-reduce:translate-y-0">
        <h1 className={headline}>Rooms in GRA,<br />Warri.</h1>
        <p className="mt-8 max-w-md text-base leading-relaxed text-white/90 sm:mt-10 sm:text-lg">Standard rooms from ₦45,000 a night with breakfast included, 24/7 power, free Wi-Fi and secure parking.</p>
        <div className="mt-7 flex flex-wrap gap-3 sm:mt-8"><Button href="/rooms" variant="light">See rooms &amp; rates</Button><Button href="/#book" variant="outline" icon="calendar">Check your dates</Button></div>
      </div>
    </div>
  </section>;
}





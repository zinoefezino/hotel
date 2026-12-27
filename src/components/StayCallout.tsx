import { photos } from "../data/hotel";
import HotelPhoto from "./HotelPhoto";
import Button from "./Button";

/**
 * Closing call to action for the rooms page: the same photo-and-overlay
 * treatment as the homepage finale, kept left-aligned here.
 */
export default function StayCallout() {
  return <section aria-labelledby="stay-callout-title" className="relative isolate overflow-hidden bg-forest text-white">
    <HotelPhoto reveal photo={photos.suite} alt="" className="absolute inset-0 -z-20 size-full" sizes="100vw" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14231c]/92 via-[#263c32]/78 to-[#263c32]/45" />
    <div className="flex flex-col items-start justify-between gap-10 px-[7%] py-20 sm:px-[6%] sm:py-24 md:flex-row md:items-end">
      <div className="max-w-xl">
        <span aria-hidden="true" className="mb-7 block h-px w-14 bg-[#d3ab6d]" />
        <h2 id="stay-callout-title" className="text-[48px] leading-[1.05] font-semibold tracking-[-.01em] sm:text-[68px]">Check dates<br /><em className="font-medium">&amp; rates.</em></h2>
        <p className="mt-5 max-w-md text-base leading-8 text-white/90">Rooms from ₦45,000 a night with breakfast included. Pick your dates and see a sample total before you enquire.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href="/stay" variant="light" icon="calendar">Plan your stay</Button>
        <Button href="/contact" variant="outline" icon="call">Contact reception</Button>
      </div>
    </div>
  </section>;
}

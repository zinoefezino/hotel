import { photos } from "../data/hotel";
import HotelPhoto from "./HotelPhoto";
import Button from "./Button";

/**
 * Final call to action: a full-bleed photograph under a deep green
 * overlay, centred and quiet — distinct from the hero above and the
 * footer below. Text itself is never animated; only the photo reveals.
 */
export default function HomeInvitation() {
  return <section aria-labelledby="home-invitation-title" className="relative isolate overflow-hidden bg-forest text-white">
    <HotelPhoto reveal photo={photos.deluxe} alt="" className="absolute inset-0 -z-20 size-full" sizes="100vw" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#14231c]/82 via-[#263c32]/72 to-[#14231c]/88" />
    <div className="mx-auto flex min-h-[560px] max-w-3xl flex-col items-center justify-center px-[7%] py-24 text-center sm:min-h-[620px] sm:px-6 sm:py-28">
      <span aria-hidden="true" className="mb-8 block h-px w-14 bg-[#d3ab6d]" />
      <h2 id="home-invitation-title" className="text-[52px] leading-[1.04] font-semibold tracking-[-.01em] sm:text-[76px]">Book your<br /><em className="font-medium">Warri stay</em></h2>
      <p className="mt-6 max-w-md text-base leading-8 text-white/90">Rooms from ₦45,000 a night with breakfast included. Check your dates, see a sample total, and reception will confirm availability.</p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/85">
        <li>Breakfast included</li>
        <li aria-hidden="true" className="size-1 rounded-full bg-[#d3ab6d]" />
        <li>24/7 power</li>
        <li aria-hidden="true" className="size-1 rounded-full bg-[#d3ab6d]" />
        <li>Secure parking</li>
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button href="/#book" variant="light" icon="calendar">Check your dates</Button>
        <Button href="/stay" variant="outline" icon="none">Plan your stay</Button>
      </div>
    </div>
  </section>;
}

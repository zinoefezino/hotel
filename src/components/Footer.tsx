import { Link } from "react-router-dom";
import { hotel, navigation, photos } from "../data/hotel";
import HotelPhoto from "./HotelPhoto";
import SiteIcon from "./SiteIcon";

/**
 * Footer on a solid deep green background; the photograph sits only
 * behind the huge Aurelia display name in the band at the very bottom,
 * under the copyright line.
 */
export default function Footer() {
  function backToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    document.querySelector<HTMLAnchorElement>("header a")?.focus({ preventScroll: true });
  }

  const linkStyle = "flex min-h-11 items-center transition-colors hover:text-white focus-visible:outline-[#d3ab6d]";

  return <footer className="border-t border-white/15 bg-forest text-white">
    <div className="px-[6%] pt-16 sm:pt-24">
    <div className="grid gap-12 sm:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-start">
      <div>
        <p className="max-w-md font-serif text-[42px] leading-[1.08] font-semibold tracking-[-.01em] sm:text-[56px]">Aurelia Hotel,<br /><span className="text-white/70">GRA, Warri.</span></p>
        <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">Rooms from ₦45,000 a night with breakfast included, 24/7 power, free Wi-Fi and secure parking.</p>
      </div>

      <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-7 text-sm text-white/85 lg:grid-cols-1">
        {navigation.filter((item) => item.href !== "/").map((item) => <Link key={item.href} to={item.href} className={linkStyle}>{item.label}</Link>)}
        <Link to="/stay" className="group inline-flex min-h-11 items-center gap-2 font-medium text-white focus-visible:outline-[#d3ab6d]">Plan your stay<SiteIcon size={16} className="text-[#d3ab6d] transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" /></Link>
        <Link to="/policies" className={linkStyle}>Hotel policies</Link>
      </nav>

      <address className="text-sm leading-7 text-white/85 not-italic">
        <p className="font-medium text-white">Contact</p>
        <p className="mt-2 flex items-start gap-2.5"><SiteIcon name="local" size={17} className="mt-1 text-[#d3ab6d]" /><span>{hotel.address}</span></p>
        <p><a href={hotel.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 transition-colors hover:text-white focus-visible:outline-[#d3ab6d]"><SiteIcon name="call" size={17} className="text-[#d3ab6d]" />{hotel.phoneDisplay}</a></p>
        <p><a href={`mailto:${hotel.email}`} className="inline-flex min-h-11 max-w-full items-center gap-2.5 break-all transition-colors hover:text-white focus-visible:outline-[#d3ab6d]">{hotel.email}</a></p>
      </address>

      <button type="button" onClick={backToTop} className="group inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-white/45 bg-transparent py-1.5 pr-1.5 pl-5 text-sm text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-[#d3ab6d] sm:col-span-2 lg:col-span-1">
        Back to top<span className="grid size-9 place-items-center rounded-full border border-white bg-white text-forest"><SiteIcon name="down" size={17} className="rotate-180" /></span>
      </button>
    </div>

    <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-6 text-xs leading-6 text-white/75 sm:mt-20">
      <span>© {new Date().getFullYear()} Aurelia Hotel, Warri.</span>
      <span>Sample website. Details shown are examples.</span>
      <span><a href="https://www.zeewebstudio.com/" className="font-medium text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-[#d3ab6d]">Website by Zee Web Studio</a></span>
    </div>
    </div>

    <div className="relative isolate mt-10 overflow-hidden sm:mt-14">
      <HotelPhoto photo={photos.footerBand} alt="" className="absolute inset-0 -z-20 size-full" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#14231c]/86 via-[#263c32]/80 to-[#14231c]/92" />
      <Link to="/" aria-label="Aurelia home" className="block w-full px-[6%] pt-10 pb-28 text-center font-serif text-[23.5vw] leading-[.82] font-semibold tracking-[-.015em] text-white [overflow-wrap:anywhere] transition-colors duration-700 hover:text-sage focus-visible:outline-offset-[-4px] focus-visible:outline-[#d3ab6d] sm:pt-14 lg:pb-12 lg:text-[21vw]">Aurelia<span aria-hidden="true" className="text-[#d3ab6d]">.</span></Link>
    </div>
  </footer>;
}

import { Link, useLocation } from "react-router-dom";
import { hotel, whatsappUrl } from "../data/hotel";
import SiteIcon from "./SiteIcon";

const itemStyle = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors";

/**
 * Sticky mobile action bar: call, a WhatsApp icon, or jump to the booking bar.
 * This is the one WhatsApp icon button on the site; it carries no text label.
 * Shown on mobile and tablet only.
 */
export default function MobileActionBar() {
  const { pathname } = useLocation();
  // On the homepage, scroll to the booking bar even if the hash is already set.
  function scrollToBooking() {
    if (pathname === "/") document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  }
  return <nav aria-label="Quick booking actions"
    className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-forest/15 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_24px_rgba(38,60,50,0.12)] backdrop-blur lg:hidden">
    <a href={hotel.phoneHref} aria-label={`Call Aurelia on ${hotel.phoneDisplay}`} className={`${itemStyle} text-forest hover:bg-sage/60`}>
      <SiteIcon name="call" size={20} />Call
    </a>
    <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${itemStyle} bg-[#1faa55] text-white hover:bg-[#178a44]`}>
      <SiteIcon name="whatsapp" size={26} />
    </a>
    <Link to="/#book" onClick={scrollToBooking} aria-label="Book a room, check dates and rates" className={`${itemStyle} bg-forest text-white hover:bg-[#42604d]`}>
      <SiteIcon name="calendar" size={20} />Book
    </Link>
  </nav>;
}

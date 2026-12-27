import { whatsappUrl } from "../data/hotel";
import SiteIcon from "./SiteIcon";

/** Sticky WhatsApp call to action, shown on mobile only. */
export default function WhatsAppButton() {
  return <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
    className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1faa55] px-5 py-3 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#178a44] lg:hidden">
    <SiteIcon name="whatsapp" size={20} />WhatsApp us
  </a>;
}

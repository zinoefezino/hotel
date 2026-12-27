import { useState } from "react";
import { Link } from "react-router-dom";
import SiteIcon from "./SiteIcon";

export default function Story() {
  const [expanded, setExpanded] = useState(false);
  return <section id="story" className="mx-auto max-w-5xl px-[7%] py-24 text-center sm:py-36">
    <h2 className="text-[clamp(47px,6.7vw,91.8px)] leading-[1.06] tracking-[-.01em] font-semibold">Some places you visit.<br /><span className="text-forest">Others, you feel.</span></h2>
    <p className="mx-auto mt-8 max-w-lg text-base leading-8 text-muted">Comfortable rooms, steady power, hot breakfast and a calm base in GRA, Warri — whether you are in town for work, family or a weekend away.</p>
    <button type="button" aria-expanded={expanded} aria-controls="story-more" onClick={() => setExpanded((value) => !value)} className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-sage bg-sage px-5 text-sm hover:border-[#dcdccb] hover:bg-[#dcdccb]">{expanded ? "Show less" : "More about Aurelia"}<SiteIcon name="down" size={16} className={expanded ? "rotate-180" : ""} /></button>
    <div id="story-more" hidden={!expanded} className="mx-auto mt-7 max-w-lg"><p className="text-base leading-8 text-muted">Rooms from ₦45,000 a night with breakfast included, a restaurant and pool on site, secure parking, and airport pickup arranged on request.</p><Link to="/about" className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm hover:text-forest">Read our story<SiteIcon size={16} /></Link></div>
  </section>;
}




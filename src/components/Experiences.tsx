import { experiences } from "../data/hotel";
import { SectionHeading } from "./Section";
import SiteIcon from "./SiteIcon";

export default function Experiences() {
  return <section id="experiences" className="grid scroll-mt-8 bg-sage md:grid-cols-2">
    <img data-reveal="image" className="h-[350px] w-full object-cover md:h-full md:min-h-[660px]" src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=85" alt="Peaceful spa pool with tropical plants and warm natural finishes" width={1200} height={1000} loading="lazy" />
    <div className="px-[8%] py-[50px] md:px-[13%] lg:py-[75px]">
      
      <SectionHeading>Restaurant, pool<br />&amp; local trips</SectionHeading>
      <p className="mt-6 mb-9 text-[13px] leading-[1.9] text-muted">Breakfast is included with every room. The restaurant serves lunch and dinner, the pool is open to guests, and reception can arrange airport pickup and local trips.</p>
      {experiences.map((experience) => <div key={experience.icon} className="flex gap-6 border-t border-[#ccd0c1] py-[19px]">
        <SiteIcon name={experience.icon} size={25} className="mt-1 text-[#6a705e]" />
        <div><h3 className="text-[26px] font-semibold">{experience.title}</h3><p className="mt-2 text-[11px] text-muted">{experience.description}</p></div>
      </div>)}
    </div>
  </section>;
}




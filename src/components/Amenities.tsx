import { amenities } from "../data/hotel";
import SiteIcon from "./SiteIcon";

export default function Amenities() {
  return <section aria-labelledby="amenities-title" className="px-[7%] py-16 sm:px-[6%] sm:py-20">
    <h2 id="amenities-title" className="text-4xl leading-none tracking-[-.05em] sm:text-6xl">Hotel amenities</h2>
    <p className="mt-5 max-w-xl text-sm leading-7 text-muted">Everything a guest in Warri asks about first — power, Wi-Fi, parking and breakfast — covered before they even call.</p>
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {amenities.map((amenity) => <li key={amenity.title} className="rounded-sm bg-sage/50 p-6">
        <SiteIcon name={amenity.icon} size={26} className="text-forest" />
        <h3 className="mt-4 text-xl font-medium">{amenity.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{amenity.description}</p>
      </li>)}
    </ul>
  </section>;
}

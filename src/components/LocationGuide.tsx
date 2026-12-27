import Button from "./Button";
import SiteIcon from "./SiteIcon";

const places = [
  { name: "Enerhen Junction", time: "About 10 minutes" },
  { name: "Effurun Roundabout", time: "10 to 15 minutes" },
  { name: "Igbudu Market, Warri", time: "10 to 15 minutes" },
  { name: "Delta Mall, Effurun", time: "15 to 20 minutes" },
  { name: "PTI Junction, Effurun", time: "15 to 20 minutes" },
  { name: "Osubi Airport", time: "25 to 35 minutes" },
] as const;

/** Sample drive times from the hotel to familiar Warri landmarks. */
export default function LocationGuide() {
  return <section aria-labelledby="location-guide-title" className="px-[7%] py-16 sm:px-[6%] sm:py-20">
    <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
      <div>
        <div className="flex flex-wrap items-center gap-4">
          <h2 id="location-guide-title" className="text-[42px] leading-[1.05] tracking-[-.01em] sm:text-[68px] font-semibold">Minutes from<br />where you<br />need to be.</h2>
        </div>
        <p className="mt-6 max-w-md text-sm leading-7 text-muted">Aurelia sits in GRA, Warri, close to the roads guests use most. Reception can arrange airport pickup and local trips, and parking is gated and guarded inside the compound.</p>
        <Button href="/contact" icon="local" className="mt-8">Contact &amp; directions</Button>
      </div>
      <div>
        <p className="flex items-center gap-2 text-sm font-medium"><SiteIcon name="local" size={18} className="text-forest" />Sample drive times from Aurelia</p>
        <ul data-reveal="section" className="mt-5 divide-y divide-forest/10 rounded-sm bg-sage/50 px-6">
          {places.map((place) => <li key={place.name} className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
            <span className="text-base font-medium">{place.name}</span>
            <span className="text-sm text-muted">{place.time} by car</span>
          </li>)}
        </ul>
        <p className="mt-4 text-xs leading-6 text-muted">Sample times for this concept website. Allow extra time when Warri traffic is heavy, especially around Effurun in the evening.</p>
      </div>
    </div>
  </section>;
}

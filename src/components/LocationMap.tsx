import { hotel } from "../data/hotel";

export default function LocationMap() {
  return <section aria-labelledby="location-title" className="bg-sage/50">
    <div className="flex flex-col justify-between gap-5 px-[7%] py-9 sm:px-[6%] md:flex-row md:items-end"><div><h2 id="location-title" className="text-[42px] tracking-[-.01em] font-semibold">Find us in GRA, Warri.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted">Aurelia Hotel, {hotel.address}. Sample address for this website preview — the map shows the GRA, Warri area.</p></div><a href="https://www.openstreetmap.org/#map=13/5.5167/5.7500" target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full border border-forest bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#42604d] hover:bg-[#42604d]">Open larger map</a></div>
    <iframe data-reveal="image" title="Interactive map of GRA, Warri, Delta State" src="https://www.openstreetmap.org/export/embed.html?bbox=5.700%2C5.480%2C5.800%2C5.550&layer=mapnik&marker=5.5167%2C5.7500" loading="lazy" referrerPolicy="no-referrer" className="h-[360px] w-full border-0 sm:h-[500px]" />
    <p className="px-[7%] py-4 text-xs text-muted sm:px-[6%]">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="font-medium">OpenStreetMap contributors</a>. If the embedded map cannot load, use the larger-map link above.</p>
  </section>;
}

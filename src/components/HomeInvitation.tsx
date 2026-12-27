import { photos } from "../data/hotel";
import HotelPhoto from "./HotelPhoto";
import Button from "./Button";

export default function HomeInvitation() {
  return <section className="grid bg-forest text-white md:grid-cols-2">
    <HotelPhoto reveal photo={photos.deluxe} alt="A warm hotel room opening onto a sunlit balcony" className="h-[340px] md:h-full md:min-h-[480px]" sizes="(min-width: 768px) 50vw, 100vw" />
    <div className="flex flex-col items-start justify-center px-[10%] py-16 sm:py-20"><h2 className="text-[56px] leading-[1.05] tracking-[-.01em] sm:text-[68px] font-semibold">Book your<br />Warri stay</h2><p className="mt-6 mb-8 max-w-sm text-sm leading-7 text-white/75">Rooms from ₦45,000 a night with breakfast included. Check your dates, see a sample total, and reception will confirm availability.</p><div className="flex flex-wrap gap-3"><Button href="/#book" variant="light">Check your dates</Button><Button href="/stay">Plan your stay</Button></div></div>
  </section>;
}





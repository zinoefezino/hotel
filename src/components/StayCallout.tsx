import Button from "./Button";
import { SectionHeading } from "./Section";

export default function StayCallout() {
  return <section className="flex flex-col items-start justify-between gap-8 bg-sage px-[7%] py-16 sm:px-[6%] md:flex-row md:items-center">
    <div><SectionHeading>Check dates &amp; rates.</SectionHeading><p className="mt-4 max-w-md text-sm leading-7 text-muted">Rooms from ₦45,000 a night with breakfast included. Pick your dates and see a sample total before you enquire.</p></div>
    <div className="flex flex-wrap gap-3"><Button href="/stay">Plan your stay</Button><Button href="/contact" variant="light">Contact reception</Button></div>
  </section>;
}

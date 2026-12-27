import { Section, SectionHeading } from "./Section";
import StayPlanner from "./StayPlanner";

export default function StaySection() {
  return <Section id="stay" className="text-center">
    
    <SectionHeading>Plan your stay<br />in Warri.</SectionHeading>
    <p className="mt-6 mb-10 text-[13px] text-muted">Choose your dates, guests and room to see a sample total in naira, breakfast included.</p>
    <StayPlanner />
  </Section>;
}




import { useState } from "react";
import SiteIcon from "./SiteIcon";

const stories = [
  {
    quote:
      "We booked two rooms for a family wedding weekend. Power never went off, breakfast was ready early, and the children loved the pool.",
    name: "Mrs Adaeze O. · Asaba · Family wedding stay",
  },
  {
    quote:
      "Two nights for work in Warri. Quiet room, fast Wi-Fi for my calls, secure parking, and reception sent my invoice on WhatsApp the same day.",
    name: "Mr Tunde B. · Lagos · Business trip",
  },
  {
    quote:
      "I checked in late after my flight and pickup was waiting. Clean room, hot shower, and the deluxe rate with breakfast was good value.",
    name: "Miss Blessing E. · Benin City · Weekend stay",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  function move(direction: number) {
    setActive(
      (current) => (current + direction + stories.length) % stories.length,
    );
  }
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="px-[7%] py-20 sm:px-[6%] sm:py-28"
    >
      <div className="flex flex-wrap items-center gap-4">
        <h2
          id="testimonials-title"
          className="text-[48px] leading-tight font-semibold tracking-[-.01em] sm:text-[68px]"
        >
          What guests say
        </h2>
      </div>
      <div className="mt-10 max-w-3xl sm:mt-14">
        <div className="grid" aria-live="polite" aria-atomic="true">
          {stories.map((story, index) => (
            <figure
              key={story.name}
              aria-hidden={index !== active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${stories.length}`}
              className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${index === active ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              <span
                aria-hidden="true"
                className="block h-14 font-serif text-8xl leading-none text-forest sm:h-20 sm:text-9xl"
              >
                “
              </span>
              <blockquote className="font-serif mt-4 text-[clamp(29.1px,3.5vw,49.3px)] leading-[1.2] font-semibold tracking-[-.01em]">
                {story.quote}
              </blockquote>
              <figcaption className="mt-7 text-sm text-muted sm:mt-9">
                {story.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex items-center justify-between gap-5 pt-6 md:mt-12">
          <div className="flex gap-2" aria-hidden="true">
            {stories.map((story, index) => (
              <span
                key={story.name}
                className={`h-1 rounded-full transition-all duration-300 motion-reduce:transition-none ${active === index ? "w-8 bg-forest" : "w-2 bg-forest/20"}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous testimonial"
              className="grid size-12 place-items-center rounded-full border border-forest/35 bg-transparent transition-colors hover:border-forest hover:bg-forest hover:text-white motion-reduce:transition-none"
            >
              <SiteIcon name="down" size={22} className="rotate-90" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next testimonial"
              className="grid size-12 place-items-center rounded-full border border-forest bg-forest text-white transition-colors hover:border-[#42604d] hover:bg-[#42604d] motion-reduce:transition-none"
            >
              <SiteIcon name="down" size={22} className="-rotate-90" />
            </button>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Sample reviews, replaced with your own guests&apos; words when your
          site is built.
        </p>
      </div>
    </section>
  );
}

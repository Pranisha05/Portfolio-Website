import { focusAreas } from "../data.js";

/* Static centered row on desktop; seamless scrolling marquee on smaller screens. */
function Group({ ariaHidden = false, className = "" }) {
  return (
    <div aria-hidden={ariaHidden} className={`flex shrink-0 items-center gap-13 pr-13 lg:pr-0 ${className}`}>
      {focusAreas.map((area, i) => (
        <span key={area} className="flex items-center gap-13">
          <span>{area}</span>
          <span className={`text-[1.3rem] text-accent ${i === focusAreas.length - 1 ? "lg:hidden" : ""}`}>✳</span>
        </span>
      ))}
    </div>
  );
}

export default function Strip() {
  return (
    <div className="overflow-hidden border-y border-line py-10">
      <div className="flex w-max animate-marquee whitespace-nowrap text-[0.78rem] font-medium uppercase tracking-[0.28em] lg:w-auto lg:animate-none lg:justify-center">
        <Group />
        <Group ariaHidden className="lg:hidden" />
      </div>
    </div>
  );
}

import { useState } from "react";
import { profile } from "../data.js";
import { ArrowUpRight, Download, Person, Pin } from "./Icons.jsx";
import { arrowNudge, btnOutline, btnPrimary, container, Em } from "./ui.jsx";

function Portrait() {
  const [hasPhoto, setHasPhoto] = useState(false);

  return (
    <figure className="relative mx-auto w-[min(320px,82%)] animate-rise pb-16 [animation-delay:200ms] lg:w-[min(360px,100%)]">
      {/* tilted outline card behind */}
      <div className="absolute inset-[-18px_-18px_46px_-32px] rotate-5 rounded-[200px_200px_14px_14px] border border-line bg-white/20" />

      <div className="relative overflow-hidden rounded-[200px_200px_10px_10px] border border-line bg-white shadow-[0_30px_60px_-30px_rgba(120,70,40,0.22)]">
        {/* 4:5 frame matches a standard portrait photo, so it isn't cropped/zoomed */}
        <div
          className={`relative grid place-items-center bg-linear-to-b from-[#fbe7d6] via-[#fdf1e6] to-[#fbf2ea] ${
            hasPhoto ? "aspect-[4/5]" : "aspect-[400/350]"
          }`}
        >
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            onLoad={() => setHasPhoto(true)}
            onError={() => setHasPhoto(false)}
            className={`absolute inset-0 size-full object-cover object-[50%_30%] ${hasPhoto ? "" : "hidden"}`}
          />
          {!hasPhoto && (
            <div className="p-8 text-center">
              <Person className="mx-auto mb-6 size-[72px] text-[#d39478]" />
              <p className="font-serif text-[1.55rem] italic text-ink">A little more personal.</p>
              <p className="mt-3.5 text-[0.8rem] text-muted">Your portrait will appear here</p>
            </div>
          )}
        </div>
        <div className="border-t border-line bg-card px-4 pb-7 pt-8 text-center">
          <p className="font-serif text-[1.85rem] leading-tight tracking-[-0.01em]">{profile.name}</p>
          <p className="mt-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-accent">
            Curious mind <span className="text-muted">·</span> Future engineer
          </p>
        </div>
      </div>

      <figcaption className="absolute inset-x-0 bottom-0 text-center font-serif text-[0.95rem] italic text-ink-soft">
        The person behind the projects.
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const step = (i) => ({ animationDelay: `${i * 80}ms` });

  return (
    <section className="pb-16 pt-12 lg:pb-20 lg:pt-14">
      <div className={`${container} grid items-center gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-12`}>
        <div>
          <p style={step(0)} className="mb-9 flex animate-rise items-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.22em]">
            <span className="size-2 animate-pulse-dot rounded-full bg-ok" />
            Computer Engineering Student
          </p>

          <h1 style={step(1)} className="max-w-[13ch] animate-rise font-serif text-[clamp(2.5rem,4.6vw,4.1rem)] font-normal leading-[1.1] tracking-[-0.025em]">
            Building my skills in software, networking and <Em>cybersecurity.</Em>
          </h1>

          <p style={step(2)} className="mt-10 max-w-[34rem] animate-rise text-[1.1rem] leading-[1.9] text-muted">
            Hi, I’m <strong className="font-semibold text-ink">{profile.name}.</strong> An aspiring engineer with a passion for building, problem solving, and turning ideas into practical solutions.
          </p>

          <div style={step(3)} className="mt-9 flex animate-rise flex-wrap gap-3.5">
            <a href="#projects" className={btnPrimary}>
              Explore my work <ArrowUpRight className={`size-[18px] ${arrowNudge}`} />
            </a>
            <a href={profile.cv} download className={btnOutline}>
              Download CV <Download className="size-[18px]" />
            </a>
          </div>

          <p style={step(4)} className="mt-10 flex animate-rise flex-wrap items-center gap-2.5 text-[0.85rem] text-muted">
            <Pin className="size-[18px]" />
            {profile.location}
            <span className="mx-2">·</span>
            Always learning, always building
          </p>
        </div>

        <Portrait />
      </div>
    </section>
  );
}

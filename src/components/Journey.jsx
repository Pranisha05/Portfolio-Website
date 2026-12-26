import { education, profile, training } from "../data.js";
import { ArrowUpRight, Book, Cap, LinkedinIn } from "./Icons.jsx";
import { container, Em, Label, Reveal } from "./ui.jsx";

function Timeline({ items }) {
  return (
    <ol className="ml-1.5 mt-12 border-l border-line">
      {items.map((item) => (
        <li key={item.title} className="group relative pb-10 pl-9 last:pb-2">
          <span className="absolute -left-[7px] -top-0.5 size-[13px] rounded-full border-2 border-accent bg-bg transition-colors group-hover:bg-accent" />
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-accent">{item.when}</p>
          <h3 className="mb-3 mt-3.5 text-[1.18rem] font-medium leading-snug">{item.title}</h3>
          <p className="text-[0.92rem] text-ink-soft">{item.where}</p>
          <p className="mt-2.5 text-[0.84rem] text-muted">{item.desc}</p>
        </li>
      ))}
    </ol>
  );
}

function Column({ id, label, Icon, title, accent, sub, items, delay = 0 }) {
  return (
    <Reveal id={id} delay={delay}>
      <Label>{label}</Label>
      <h2 className="flex flex-wrap items-center gap-4 font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.15] tracking-[-0.02em]">
        <Icon className="size-8 text-accent" strokeWidth={1.5} />
        <span>
          {title} <Em>{accent}</Em>
        </span>
      </h2>
      <p className="mt-4 text-muted">{sub}</p>
      <Timeline items={items} />
    </Reveal>
  );
}

function LinkedInCard() {
  return (
    <Reveal>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-20 grid items-center gap-8 rounded-[10px] border border-line bg-bg-alt px-6 py-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d9b9a8] hover:shadow-[0_20px_40px_-28px_rgba(120,60,30,0.35)] sm:grid-cols-[auto_1fr] sm:px-10 sm:py-10 lg:grid-cols-[auto_1fr_auto]"
      >
        <span className="grid size-[78px] place-items-center rounded-[10px] border border-line bg-bg text-accent">
          <LinkedinIn className="size-[38px]" strokeWidth={2.2} />
        </span>

        <div>
          <Label className="mb-2.5 text-[0.66rem]">My professional network</Label>
          <h2 className="font-serif text-[clamp(1.7rem,2.6vw,2.3rem)] font-normal leading-[1.2] tracking-[-0.015em]">
            Let’s connect on <Em>LinkedIn.</Em>
          </h2>
          <p className="mt-3.5 text-[0.92rem] text-muted">
            A place to share my journey, exchange ideas, and connect with people in technology.
          </p>
        </div>

        <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
          <span className="inline-flex items-center gap-2.5 font-medium transition-colors group-hover:text-accent">
            View profile
            <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="mt-1.5 block text-[0.78rem] text-muted">{profile.linkedinHandle}</span>
        </div>
      </a>
    </Reveal>
  );
}

export default function Journey() {
  return (
    <section className="py-20 lg:py-30">
      <div className={`${container} grid gap-16 lg:grid-cols-2 lg:gap-20`}>
        <Column
          id="education"
          label="04 / Education"
          Icon={Cap}
          title="A strong"
          accent="foundation."
          sub="The academic chapters of my journey."
          items={education}
        />
        <Column
          id="training"
          label="05 / Training & fellowships"
          Icon={Book}
          title="Learning"
          accent="beyond class."
          sub="Practical experiences that connect the dots."
          items={training}
          delay={80}
        />
      </div>
      <div className={container}>
        <LinkedInCard />
      </div>
    </section>
  );
}

import { skills } from "../data.js";
import { Code, Network, Shield } from "./Icons.jsx";
import { Chips, container, Em, h2, Label, Reveal } from "./ui.jsx";

const icons = { network: Network, code: Code, shield: Shield };

export default function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-bg-alt py-20 lg:py-30">
      <div className={container}>
        <Reveal>
          <Label>03 / My toolkit</Label>
          <h2 className={h2}>
            Different tools.
            <br />
            <Em>One curious mind.</Em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 80}>
                <Icon className="size-[34px] text-accent" strokeWidth={1.5} />
                <h3 className="mb-3 mt-5 text-[1.3rem] font-medium">{s.title}</h3>
                <p className="mb-6 text-[0.95rem] text-muted">{s.blurb}</p>
                <Chips items={s.items} large />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

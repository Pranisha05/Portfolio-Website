import { stats } from "../data.js";
import { container, Em, h2, Label, Reveal } from "./ui.jsx";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-30">
      <div className={`${container} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
        <Reveal>
          <Label>01 / About me</Label>
          <h2 className={h2}>
            An engineer in the making.
            <br />A learner <Em>at heart.</Em>
          </h2>
        </Reveal>

        <Reveal delay={80} className="text-[1.05rem] leading-[1.85] text-muted">
          <p>
            I’m a final year Computer Engineering student at Khwopa College of Engineering, with an interest in software
            development, computer networking and cybersecurity.
          </p>
          <p className="mt-6">
            I enjoy understanding how technology works, from developing backend APIs to exploring how computer networks
            communicate. I’m particularly interested in networking and cybersecurity, and I’m working to develop my
            practical skills in these areas.
          </p>
          <p className="mt-6">
            I believe in learning through projects, exploring new technologies and continuously improving my technical
            knowledge.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-10 sm:flex sm:gap-11">
            {stats.map((s) => (
              <div key={s.label} className="sm:min-w-32">
                <dt className="font-serif text-[2rem] leading-[1.1] text-ink sm:text-[2.6rem]">
                  {s.value}
                  {s.unit && <small className="text-[1.5rem]">{s.unit}</small>}
                </dt>
                <dd className="mt-3 text-[0.82rem] leading-normal">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

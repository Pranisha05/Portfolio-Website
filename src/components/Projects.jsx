import { profile, projects } from "../data.js";
import { ArrowUpRight, Github } from "./Icons.jsx";
import { Chips, container, Em, h2, Label, Reveal } from "./ui.jsx";

/* ---------- illustrated card headers ---------- */
function TamperVisual() {
  return (
    <div className="relative aspect-[212/175] w-[52%] rounded-[2px] bg-linear-135 from-[#d8cbb6] via-[#f0dccb] to-[#e8a888] shadow-[0_14px_30px_-14px_rgba(120,60,30,0.4)] transition-transform duration-500 group-hover:scale-104">
      <div className="absolute left-[15%] top-[18%] grid h-[64%] w-[70%] place-items-center border border-accent bg-[linear-gradient(rgba(196,67,42,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(196,67,42,.12)_1px,transparent_1px)] bg-size-[14px_14px]">
        <div className="h-[60%] w-[55%] animate-heat rounded-[30%] bg-[radial-gradient(circle,#c4432a_0%,rgba(214,90,60,.7)_30%,rgba(230,140,110,.2)_70%,transparent_100%)] blur-[4px]" />
      </div>
      <span className="absolute bottom-[6%] left-[6%] font-mono text-[0.5rem] uppercase tracking-[0.2em] text-ink-soft">
        Integrity / Analysis
      </span>
    </div>
  );
}

function CodeVisual() {
  return (
    <div className="w-fit min-w-[68%] -rotate-3 rounded-md bg-[#253029] px-5 pb-5 pt-4 font-mono text-[0.6rem] sm:text-[0.68rem] leading-[1.9] text-[#e9e4d8] shadow-[0_18px_30px_-16px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-103">
      <div className="mb-3.5 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-[7px] rounded-full bg-[#e7b6a5]" />
        ))}
      </div>
      {/* Mirrors the real project: auth routes, JWT-protected post APIs, real-time chat */}
      <code className="block whitespace-nowrap">
        <span className="text-[0.9em] text-[#9aa69c]">// server.js</span>
        <br />
        <span className="text-[#f0a27f]">app</span>.use(<span className="text-[#c9e3a6]">"/auth"</span>, authRoutes);
        <br />
        <span className="text-[#f0a27f]">app</span>.use(<span className="text-[#c9e3a6]">"/posts"</span>, <span className="text-[#a8d4ff]">verifyJWT</span>, posts);
        <br />
        <span className="text-[#f0a27f]">io</span>.on(<span className="text-[#c9e3a6]">"connection"</span>, handleChat);
      </code>
    </div>
  );
}

const waveHeights = [18, 34, 50, 28, 62, 40, 72, 30, 56, 78, 44, 66, 24, 58, 80, 36, 52, 70, 26, 48, 64, 32, 54, 20, 42, 30];

function VoiceVisual() {
  return (
    <div className="w-[70%] text-center">
      <p lang="ne" className="font-deva text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.1] text-[#2b2326]">
        नमस्ते
      </p>
      <div className="my-2 flex h-20 items-center justify-center gap-1">
        {waveHeights.map((h, i) => (
          <i
            key={i}
            className="w-[3px] animate-wave rounded-sm bg-[#6d5a63]"
            style={{ height: h, animationDelay: `${(i * 0.07).toFixed(2)}s` }}
          />
        ))}
      </div>
      <span className="text-[0.5rem] uppercase tracking-[0.3em] text-[#5b4c55]">Every voice matters</span>
    </div>
  );
}

/* Default artwork for any project without a custom illustration:
   the project's tags as a little "stack" on a soft dotted background. */
function DefaultVisual({ project }) {
  return (
    <div className="flex w-[70%] flex-col items-center gap-2.5 text-center transition-transform duration-500 group-hover:scale-103">
      <p className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] italic leading-tight text-ink">{project.title}</p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {project.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full border border-ink/15 bg-white/60 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const visuals = {
  tamper: { bg: "bg-linear-160 from-[#fbe9d8] to-[#f8e7d8]", Art: TamperVisual },
  social: { bg: "bg-[#e7e3da]", Art: CodeVisual },
  voice: { bg: "bg-[#d9d3f0]", Art: VoiceVisual },
};

// Background tints rotated across projects that use the default artwork
const defaultBgs = [
  "bg-[#e3ebe1] bg-[radial-gradient(rgba(42,36,32,.08)_1px,transparent_1px)] bg-size-[14px_14px]",
  "bg-[#f3e3d3] bg-[radial-gradient(rgba(42,36,32,.08)_1px,transparent_1px)] bg-size-[14px_14px]",
  "bg-[#dfe4ee] bg-[radial-gradient(rgba(42,36,32,.08)_1px,transparent_1px)] bg-size-[14px_14px]",
];

function ProjectCard({ project, index }) {
  const custom = visuals[project.id];
  const bg = custom ? custom.bg : defaultBgs[index % defaultBgs.length];
  const Art = custom ? custom.Art : DefaultVisual;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-card transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-28px_rgba(80,50,30,0.35)]"
    >
      <div className={`relative grid aspect-[420/272] place-items-center overflow-hidden border-b border-line ${bg}`}>
        <span className="absolute left-5 top-4 text-[0.82rem] text-ink-soft">{String(index + 1).padStart(2, "0")}</span>
        <Art project={project} />
        <span className="absolute bottom-4 right-4 grid size-[38px] place-items-center rounded-full bg-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight className="size-[18px]" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-7 pb-8 pt-8">
        <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-accent">{project.kicker}</p>
        <h3 className="mb-4 mt-5 font-serif text-[1.6rem] font-normal tracking-[-0.01em]">{project.title}</h3>
        <p className="text-[0.95rem] leading-[1.8] text-muted">{project.description}</p>
        <Chips items={project.tags} className="mt-auto pt-6" />
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-30">
      <div className={container}>
        <Reveal className="mb-15 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Label>02 / Selected work</Label>
            <h2 className={h2}>
              Learning by <Em>building.</Em>
            </h2>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 inline-flex items-center gap-3.5 border-b border-ink pb-3 text-[0.95rem] transition-colors hover:border-accent hover:text-accent"
          >
            More on GitHub <Github className="size-[18px]" />
          </a>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { navLinks } from "../data.js";
import { ArrowUpRight } from "./Icons.jsx";
import { arrowNudge, btnPrimary, scrollToTop } from "./ui.jsx";

export function Logo() {
  return (
    <a href="#top" onClick={scrollToTop} className="font-sans text-[1.85rem] font-bold leading-none tracking-[-0.04em]" aria-label="Pranisha — home">
      pranisha<span className="text-accent">.</span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <header id="top" className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md">
      <div className="relative mx-auto flex w-[min(1400px,calc(100%-1.5rem))] items-center justify-between border-b border-line px-5 py-4 lg:px-10 lg:py-6">
        <Logo />

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          className="relative size-[42px] cursor-pointer rounded-md border border-line lg:hidden"
        >
          <span className={`absolute inset-x-[11px] h-[1.5px] bg-ink transition-all duration-300 ${open ? "top-5 rotate-45" : "top-4"}`} />
          <span className={`absolute inset-x-[11px] h-[1.5px] bg-ink transition-all duration-300 ${open ? "top-5 -rotate-45" : "top-6"}`} />
        </button>

        <nav
          id="site-nav"
          className={`absolute inset-x-0 top-full flex flex-col border-b border-line bg-bg px-6 pb-6 pt-2 transition-all duration-300
            lg:static lg:flex-row lg:items-center lg:gap-10 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto
            ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
        >
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              className={`group relative border-b border-line py-3.5 transition-colors hover:text-ink lg:border-0 lg:py-0 ${
                active === id ? "text-ink" : "text-ink-soft"
              }`}
            >
              {label}
              <span
                className={`absolute -bottom-1 left-0 hidden h-px bg-accent transition-all duration-300 lg:block ${
                  active === id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
          <a href="#contact" onClick={close} className={`${btnPrimary} mt-5 justify-between px-5! py-3! lg:mt-0 lg:py-2.5!`}>
            Let’s talk <ArrowUpRight className={`size-[18px] ${arrowNudge}`} />
          </a>
        </nav>
      </div>
    </header>
  );
}

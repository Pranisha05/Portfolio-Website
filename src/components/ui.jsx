import { useEffect, useRef, useState } from "react";

/* ---------- shared class strings ---------- */
export const container = "mx-auto w-[min(1320px,calc(100%-2.4rem))] sm:w-[min(1320px,calc(100%-3rem))]";

export const btn =
  "group inline-flex items-center gap-6 rounded-[4px] border px-6 py-4 text-[0.98rem] font-medium transition-colors duration-300 cursor-pointer disabled:cursor-progress disabled:opacity-70";
export const btnPrimary = `${btn} border-transparent bg-accent text-white hover:bg-accent-dark`;
export const btnOutline = `${btn} border-line text-ink hover:border-ink`;
export const arrowNudge = "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export const h2 = "font-serif font-normal text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.15] tracking-[-0.02em]";

/* ---------- small components ---------- */
export function Em({ children }) {
  return <em className="font-serif italic text-accent">{children}</em>;
}

export function Label({ children, className = "" }) {
  return (
    <p className={`mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-accent ${className}`}>{children}</p>
  );
}

export function Chips({ items, large = false, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={
            large
              ? "rounded-[3px] border border-line bg-bg px-3 py-2 text-[0.78rem] text-ink-soft transition-colors hover:border-accent hover:text-accent"
              : "rounded-[3px] border border-line bg-bg-alt px-2.5 py-1 text-[0.7rem] text-ink-soft"
          }
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* Fades + lifts its children into view the first time they scroll on screen. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate] duration-800 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Smoothly scrolls to the very top. (A plain href="#top" does nothing because
   the target header is sticky and therefore always "in view".) */
export function scrollToTop(e) {
  e?.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

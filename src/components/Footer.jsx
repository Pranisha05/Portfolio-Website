import { profile } from "../data.js";
import { Logo } from "./Header.jsx";
import { ArrowUpRight } from "./Icons.jsx";
import { container, scrollToTop } from "./ui.jsx";

export default function Footer() {
  return (
    <footer className="py-11">
      <div className={`${container} flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left`}>
        <Logo />
        <p className="text-[0.8rem] text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" onClick={scrollToTop} className="inline-flex items-center gap-3 text-[0.88rem] transition-colors hover:text-accent">
          Back to top <ArrowUpRight className="size-[18px]" />
        </a>
      </div>
    </footer>
  );
}

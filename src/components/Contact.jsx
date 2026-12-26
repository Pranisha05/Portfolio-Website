import { useEffect, useRef, useState } from "react";
import { FORM_ENDPOINT, profile } from "../data.js";
import { ArrowUpRight, Check, Copy, Github, LinkedinBox, Mail, Pin, Send } from "./Icons.jsx";

/* Copies the email to the clipboard and briefly shows "Copied". */
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback for browsers/contexts without the Clipboard API
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      title="Copy email"
      className={`inline-grid size-8 cursor-pointer place-items-center rounded-md border transition-colors ${
        copied ? "border-ok/40 bg-ok/10 text-ok" : "border-line bg-bg text-ink-soft hover:border-accent hover:text-accent"
      }`}
    >
      {copied ? <Check className="size-4" strokeWidth={2} /> : <Copy className="size-4" />}
      <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
    </button>
  );
}
import { btnPrimary, container, Em, h2, Label, Reveal } from "./ui.jsx";

const empty = { name: "", email: "", subject: "", message: "", _honey: "" };
const DEFAULT_NOTE = ""; // shown under the button when idle; status messages still appear here
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputCls = (invalid) =>
  `w-full rounded-lg border bg-white/70 px-4 py-4 text-[0.95rem] text-ink placeholder:text-[#8d847b] outline-none transition
   focus:border-accent focus:ring-3 focus:ring-accent/12 ${invalid ? "border-accent" : "border-line"}`;

function Field({ label, children }) {
  return (
    <label className="grid gap-2.5">
      <span className="text-[0.85rem] font-medium">{label}</span>
      {children}
    </label>
  );
}

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [invalid, setInvalid] = useState({});
  const [state, setState] = useState({ status: "idle", note: DEFAULT_NOTE });

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (invalid[name]) setInvalid((i) => ({ ...i, [name]: false }));
  };

  const validate = () => {
    const next = {
      name: !values.name.trim(),
      email: !emailRe.test(values.email.trim()),
      subject: !values.subject.trim(),
      message: !values.message.trim(),
    };
    setInvalid(next);
    return !Object.values(next).some(Boolean);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setState({ status: "error", note: "Please fill in every field with a valid email address." });
      return;
    }
    if (values._honey) return; // bot filled the hidden field

    setState({ status: "sending", note: "Sending your message…" });
    const v = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, val.trim()]));

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          subject: v.subject,
          message: v.message,
          _subject: `Portfolio message: ${v.subject}`,
          _replyto: v.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || String(result.success) !== "true") throw new Error(result.message || "Request failed");

      setValues(empty);
      setState({ status: "sent", note: "Thank you! Your message is on its way — I’ll get back to you soon." });
      setTimeout(() => setState({ status: "idle", note: DEFAULT_NOTE }), 6000);
    } catch (err) {
      console.error("Contact form error:", err);
      setState({ status: "error", note: `Something went wrong. Please email me directly at ${profile.email}.` });
    }
  };

  const sending = state.status === "sending";
  const noteColor = state.status === "sent" ? "text-ok font-medium" : state.status === "error" ? "text-accent font-medium" : "text-muted";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid gap-6 rounded-2xl border border-line bg-bg p-6 shadow-[0_30px_60px_-40px_rgba(120,70,40,0.3)] sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" value={values.name} onChange={update} placeholder="Your Name" autoComplete="name" className={inputCls(invalid.name)} />
        </Field>
        <Field label="Email address">
          <input type="email" name="email" value={values.email} onChange={update} placeholder="you@example.com" autoComplete="email" className={inputCls(invalid.email)} />
        </Field>
      </div>
      <Field label="Subject">
        <input name="subject" value={values.subject} onChange={update} placeholder="What’s on your mind?" className={inputCls(invalid.subject)} />
      </Field>
      <Field label="Your message">
        <textarea name="message" value={values.message} onChange={update} rows={5} placeholder="Tell me a little about it…" className={`${inputCls(invalid.message)} min-h-[115px] resize-y`} />
      </Field>

      {/* Spam honeypot: hidden from humans */}
      <input type="text" name="_honey" value={values._honey} onChange={update} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <button type="submit" disabled={sending} className={`${btnPrimary} w-full justify-center gap-3!`}>
        {sending ? "Sending…" : state.status === "sent" ? "Message sent" : "Send message"}
        <Send className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
      <p role="status" aria-live="polite" className={`text-center text-[0.78rem] empty:hidden ${noteColor}`}>
        {state.note}
      </p>
    </form>
  );
}

export default function Contact() {
  const linkCls = "inline-flex items-center gap-3.5 transition-colors hover:text-accent";
  return (
    <section id="contact" className="border-y border-line bg-bg-alt py-20 lg:py-30">
      <div className={`${container} grid items-start gap-14 lg:grid-cols-2 lg:gap-20`}>
        <Reveal>
          <Label>06 / Let’s connect</Label>
          <h2 className={h2}>
            Good things start
            <br />
            with a <Em>conversation.</Em>
          </h2>
          <p className="mt-9 max-w-[27rem] text-[1.02rem] leading-[1.85] text-muted">
            Have an opportunity, a project idea, or simply a question? I’d love to hear from you.
          </p>

          <ul className="mt-10 grid gap-5">
            <li className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className={`${linkCls} text-[1.02rem]`}>
                <Mail className="size-[18px] text-accent" />
                <span className="break-all">{profile.email}</span>
              </a>
              <CopyEmail />
            </li>
            {/* <li className="inline-flex items-center gap-3.5 text-[0.85rem] text-muted">
              <Pin className="size-[18px]" /> {profile.address}
            </li> */}
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <LinkedinBox className="size-[18px]" /> Connect on LinkedIn <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <Github className="size-[18px]" /> Find me on GitHub <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

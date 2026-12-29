import { useState } from "react";
import { profile } from "../data/content";
import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon, TryHackMeIcon } from "./SocialLinks";

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="ml-auto shrink-0 rounded border border-ink-600 px-2 py-1 font-mono text-[10px] text-slate-400 transition-colors hover:border-mint-400/50 hover:text-mint-300"
      aria-label={`Copy ${label}`}
    >
      {copied ? "copied ✓" : "copy"}
    </button>
  );
}

export default function Contact({ embedded = false }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    setStatus("sending");
    setFieldErrors({});
    setFormError("");

    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => null);

      if (res.ok && json?.ok) {
        setStatus("sent");
        form.reset();
      } else if (json?.errors) {
        setFieldErrors(json.errors);
        setStatus("idle");
      } else {
        setFormError(json?.error || "Message could not be delivered. Please try LinkedIn instead.");
        setStatus("error");
      }
    } catch {
      setFormError("Network error — the message service is unreachable. Please try LinkedIn.");
      setStatus("error");
    }
  };

  const channels = [
    { label: "LinkedIn", value: "linkedin.com/in/hemantkhadka", copy: profile.linkedin, href: profile.linkedin, icon: <LinkedInIcon className="h-5 w-5" /> },
    { label: "GitHub", value: "@Decipline", copy: profile.github, href: profile.github, icon: <GitHubIcon className="h-5 w-5" /> },
    { label: "TryHackMe", value: "tryhackme.com/p/hemantjungkhadka", copy: profile.tryhackme, href: profile.tryhackme, icon: <TryHackMeIcon className="h-5 w-5" /> },
  ];

  const inputCls = (err) =>
    `w-full rounded-lg border bg-ink-900/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-colors ${
      err ? "border-red-400/60 focus:border-red-400" : "border-ink-600 focus:border-mint-400/60 focus:ring-1 focus:ring-mint-400/30"
    }`;

  return (
    <section id="contact" className={`grid-bg relative bg-ink-950 ${embedded ? "py-8" : "py-24"}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mint-400">
            // contact
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Let's talk <span className="text-gradient">Blue Team</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-slate-muted sm:text-base">
            Interested in SOC Analyst L1 or junior cybersecurity roles? Reach out on
            LinkedIn or use the form — messages are delivered to Hemant's inbox.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="glass flex h-full flex-col rounded-xl p-6">
              <h3 className="font-semibold text-white">Professional profiles</h3>
              <ul className="mt-5 flex-1 space-y-3">
                {channels.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 rounded-lg border border-ink-700/60 bg-ink-900/50 px-4 py-3 transition-colors hover:border-mint-400/40">
                    <a href={c.href} target="_blank" rel="noreferrer" className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-mint-400/25 bg-mint-400/10 text-mint-300">
                        {c.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-500">{c.label}</span>
                        <span className="block truncate text-sm text-slate-200">{c.value}</span>
                      </span>
                    </a>
                    <CopyButton text={c.copy} label={c.label} />
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <a
                  href={profile.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-md border border-mint-400/40 bg-mint-400/10 px-5 py-2.5 text-sm font-medium text-mint-300 transition-colors hover:bg-mint-400/20"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"/></svg>
                  Download CV
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass rounded-xl p-6">
              {status === "sent" ? (
                <div className="flex min-h-72 flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cyber-400/40 bg-cyber-400/10">
                    <svg className="h-7 w-7 text-cyber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">Message sent</h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-muted">
                    Thanks for reaching out — Hemant will get back to you. For faster
                    responses, connect on LinkedIn.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-md border border-ink-600 px-5 py-2 text-sm text-slate-300 transition-colors hover:border-mint-400/50 hover:text-mint-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-4">
                  <h3 className="font-semibold text-white">Send a message</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cf-name" className="sr-only">Your name</label>
                      <input id="cf-name" required type="text" name="name" placeholder="Your name" autoComplete="name" minLength={2} maxLength={120} className={inputCls(fieldErrors.name)} />
                      {fieldErrors.name && <p className="mt-1 text-xs text-red-400">{fieldErrors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="sr-only">Your email</label>
                      <input id="cf-email" required type="email" name="email" placeholder="Your email" autoComplete="email" maxLength={200} className={inputCls(fieldErrors.email)} />
                      {fieldErrors.email && <p className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cf-subject" className="sr-only">Subject</label>
                    <input id="cf-subject" type="text" name="subject" placeholder="Subject (e.g. SOC Analyst L1 opportunity)" maxLength={200} className={inputCls(fieldErrors.subject)} />
                    {fieldErrors.subject && <p className="mt-1 text-xs text-red-400">{fieldErrors.subject}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-message" className="sr-only">Message</label>
                    <textarea
                      id="cf-message"
                      required
                      name="message"
                      rows={5}
                      placeholder="Tell me about the role or opportunity…"
                      minLength={10}
                      maxLength={4000}
                      className={`${inputCls(fieldErrors.message)} resize-none`}
                    />
                    {fieldErrors.message && <p className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>}
                  </div>
                  {/* Honeypot — hidden from humans */}
                  <div className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="cf-website">Website</label>
                    <input id="cf-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  {formError && <p className="text-sm text-red-400">{formError}</p>}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-md bg-mint-400 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-mint-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Send Message"}
                  </button>
                  <p className="text-center font-mono text-[10px] text-slate-600">
                    delivered via the site backend — spam-protected
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

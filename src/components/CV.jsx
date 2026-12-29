import { experience, learningPath, profile, projects, skillCategories, tryhackmeProfile } from "../data/content";

// Printable, ATS-friendly CV — rendered at /?cv=1.
// Reads the same content.js data as the website, so it stays in sync.
// Admin note: to swap in a designed PDF instead, point Download CV buttons
// at a file in /public and remove this route.

function H({ children }) {
  return (
    <h2 className="mt-4 border-b border-slate-300 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0e7490] first:mt-0">
      {children}
    </h2>
  );
}

export default function CV() {
  const allRooms = learningPath.flatMap((p) => p.items);

  return (
    <div className="min-h-screen bg-slate-100 py-6 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-3 flex max-w-3xl justify-end gap-3 px-4">
        <button
          onClick={() => window.print()}
          className="rounded-md bg-[#0e7490] px-5 py-2 text-sm font-semibold text-white hover:bg-[#155e75]"
        >
          Save as PDF
        </button>
        <a href="/" className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          ← Back to portfolio
        </a>
      </div>

      <article className="cv-sheet mx-auto max-w-3xl bg-white p-8 text-[13px] leading-snug text-slate-800 shadow-sm print:rounded-none print:p-6 print:shadow-none">
        {/* Header */}
        <header className="text-center">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">{profile.name}</h1>
          <p className="mt-0.5 text-sm font-semibold text-[#0e7490]">{profile.title}</p>
          <p className="mt-1 text-xs text-slate-600">
            {profile.location} · linkedin.com/in/hemantkhadka · github.com/Decipline · tryhackme.com/p/hemantjungkhadka
          </p>
        </header>

        <H>Professional Summary</H>
        <p className="mt-1.5 text-justify">
          SOC Analyst candidate and Assistant Network Engineer building practical security
          operations skills through hands-on SIEM labs (Wazuh, Splunk Enterprise), Windows
          Event Log analysis, and structured Blue Team learning. Combines ISP network
          engineering experience with developing expertise in security monitoring, alert
          investigation, and incident response fundamentals. Targeting SOC Analyst L1 and
          junior cybersecurity roles.
        </p>

        <H>Education</H>
        <p className="mt-1.5">
          <span className="font-semibold">Bachelor of Engineering in Information Technology (BE.IT)</span>
          <br />
          <span className="text-slate-600">Everest Engineering College, Pokhara University</span>
        </p>

        <H>Professional Experience</H>
        {experience.map((j) => (
          <div key={j.role} className="mt-1.5">
            <p className="font-semibold">{j.role} — {j.company}</p>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
              {j.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}

        <H>Technical Skills</H>
        <div className="mt-1.5 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {skillCategories.map((cat) => (
            <p key={cat.name}>
              <span className="font-semibold">{cat.name}:</span>{" "}
              <span className="text-slate-700">{cat.items.map((i) => i.name).join(", ")}</span>
            </p>
          ))}
        </div>

        <H>Cybersecurity Projects</H>
        {projects.map((p) => (
          <div key={p.slug} className="mt-1.5 break-inside-avoid">
            <p>
              <span className="font-semibold">{p.title}</span>{" "}
              <span className="text-slate-500">({p.status})</span>
            </p>
            <p className="text-slate-700">{p.objective}</p>
            <p className="text-slate-500">Tech: {p.technologies.join(", ")}</p>
          </div>
        ))}
        <p className="mt-1 text-slate-600">
          Documentation: github.com/Decipline/SOC-Blue-Team
        </p>

        <H>Training & Learning</H>
        <p className="mt-1.5">
          <span className="font-semibold">TryHackMe</span> — {allRooms.length} rooms completed:{" "}
          {allRooms.join("; ")}.
        </p>
        <p className="mt-1 text-slate-700">
          Certifications in progress: AI SOC Analyst, Incident Response. Room completions
          are learning achievements, not professional certifications.
        </p>

        <H>Links</H>
        <ul className="mt-1.5 space-y-0.5 text-slate-700">
          <li>LinkedIn: {profile.linkedin}</li>
          <li>GitHub: {profile.github}</li>
          <li>Portfolio repo: {profile.repo}</li>
          <li>TryHackMe: {tryhackmeProfile}</li>
          <li>Portfolio: this site ({typeof window !== "undefined" ? window.location.origin : ""})</li>
        </ul>
      </article>
    </div>
  );
}

import { profile, experience, projects, skillCategories, learningPath } from "../data/content";
import Contact from "../components/Contact";
import { Panel, PageHeader, Badge } from "../components/soc/ui";
import { GitHubIcon, LinkedInIcon, TryHackMeIcon } from "../components/SocialLinks";

const allRooms = learningPath.reduce((n, p) => n + p.items.length, 0);
const job = experience[0];
const topSkills = skillCategories.flatMap((c) => c.items).slice(0, 12);

// Recruiter Center — clean, scannable candidate evaluation page.
export default function Recruiter() {
  return (
    <div>
      <PageHeader
        eyebrow="recruiter center"
        title="Candidate Evaluation"
        desc="Everything a hiring manager needs in one place — honest about lab-level experience and in-progress certifications."
      />

      {/* Headline strip */}
      <div className="glass mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl p-5">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white">{profile.name}</h2>
          <p className="mt-0.5 text-sm text-mint-300">{profile.title}</p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">{profile.location} · BE.IT, Pokhara University</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href={profile.cvPath} target="_blank" rel="noreferrer" className="rounded-md bg-mint-400 px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-mint-300">
            Download CV
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-ink-600 px-4 py-2.5 text-sm text-slate-200 hover:border-mint-400/50 hover:text-mint-300">
            <LinkedInIcon /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-ink-600 px-4 py-2.5 text-sm text-slate-200 hover:border-mint-400/50 hover:text-mint-300">
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Professional Summary">
          <p className="text-sm leading-relaxed text-slate-300">{profile.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Early-career SOC candidate with real ISP network engineering experience and
            hands-on security lab work. Best fit for L1 / junior roles with mentorship.
          </p>
        </Panel>

        <Panel title="At a Glance">
          <dl className="space-y-2 font-mono text-[11px]">
            <div className="flex justify-between"><dt className="text-slate-500">current role</dt><dd className="text-right text-slate-300">{job.role}, {job.company}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">SIEM exposure</dt><dd className="text-slate-300">Wazuh · Splunk (labs)</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">projects</dt><dd className="text-slate-300">{projects.length} labs · all documented</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">training</dt><dd className="text-slate-300">{allRooms} TryHackMe rooms</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">certifications</dt><dd className="text-amber-300">2 in progress</dd></div>
          </dl>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Experience" subtitle="verified responsibilities only">
          <h3 className="font-semibold text-white">{job.role} — {job.company}</h3>
          <ul className="mt-2.5 space-y-1.5">
            {job.responsibilities.slice(0, 5).map((r) => (
              <li key={r} className="flex items-start gap-2 text-xs text-slate-400">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint-400" />{r}
              </li>
            ))}
          </ul>
          <p className="mt-2 font-mono text-[10px] text-slate-600">dates not publicly listed</p>
        </Panel>

        <Panel title="Education">
          <h3 className="font-semibold text-white">BE.IT — Information Technology</h3>
          <p className="mt-1 text-sm text-slate-muted">Everest Engineering College, Pokhara University</p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-slate-500">core competencies</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {topSkills.map((s) => (
              <span key={s.name} className="rounded-full border border-ink-600 bg-ink-800/60 px-2.5 py-1 text-[10px] text-slate-300">
                {s.name}
              </span>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Practical Projects" subtitle="all in progress — documentation public" className="mt-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {projects.map((p) => (
            <a key={p.slug} href={`#project/${p.slug}`} className="rounded-lg border border-ink-700/60 bg-ink-950/40 p-4 transition-colors hover:border-mint-400/40">
              <p className="font-mono text-[10px] uppercase tracking-widest text-mint-400">{p.id} · {p.status}</p>
              <p className="mt-1 text-sm font-semibold text-white">{p.title}</p>
              <p className="mt-1 line-clamp-2 text-[11px] text-slate-500">{p.objective}</p>
            </a>
          ))}
        </div>
        <a href={profile.repo} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-mint-300 hover:text-mint-200">
          <GitHubIcon className="h-3.5 w-3.5" /> github.com/Decipline/SOC-Blue-Team ↗
        </a>
      </Panel>

      <Panel title="Training" className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-300">
            <span className="font-semibold text-white">{allRooms} TryHackMe rooms</span> completed across SOC/Blue Team, networking, and security careers.
          </p>
          <div className="flex gap-2">
            <Badge tone="Medium">AI SOC Analyst — in progress</Badge>
            <Badge tone="Medium">Incident Response — in progress</Badge>
          </div>
        </div>
        <a href={profile.tryhackme} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-cyber-300 hover:text-cyber-200">
          <TryHackMeIcon className="h-3.5 w-3.5" /> tryhackme.com/p/hemantjungkhadka ↗
        </a>
      </Panel>

      {/* Contact */}
      <div className="mt-8">
        <Contact embedded />
      </div>
    </div>
  );
}

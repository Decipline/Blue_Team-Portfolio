import { experience, timeline, profile } from "../data/content";
import { Panel, PageHeader } from "../components/soc/ui";

export default function ExperiencePage() {
  const job = experience[0];

  return (
    <div>
      <PageHeader
        eyebrow="experience & education"
        title="Professional Background"
        desc="Verified work history and education. Employment dates are not publicly listed."
      />

      {/* Current role */}
      <Panel title="Current Position" subtitle="verified responsibilities">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-white">{job.role}</h2>
          <span className="font-semibold text-mint-300">{job.company}</span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-slate-500">dates not publicly listed</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {job.responsibilities.map((r) => (
            <li key={r} className="flex items-start gap-2.5 rounded-md border border-ink-700/60 bg-ink-950/40 px-3.5 py-2.5 text-sm text-slate-300">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              {r}
            </li>
          ))}
        </ul>
      </Panel>

      {/* Timeline */}
      <Panel title="Career Timeline" subtitle="sequence only — dates not published" className="mt-4" pad={false}>
        <ol className="p-4">
          {timeline.map((item, i) => (
            <li key={item.title} className="relative flex gap-5 pb-8 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-mint-400/40 bg-ink-950 font-mono text-[11px] font-semibold text-mint-300">
                  {i + 1}
                </span>
                {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-ink-600" />}
              </div>
              <div className="pt-1.5">
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-cyber-300">{item.org}</p>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      {/* Education */}
      <Panel title="Education" className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-semibold text-white">Bachelor of Engineering in Information Technology (BE.IT)</h3>
          <span className="font-mono text-xs text-slate-400">Graduate</span>
        </div>
        <p className="mt-1 text-sm text-slate-muted">{profile.education}</p>
      </Panel>
    </div>
  );
}

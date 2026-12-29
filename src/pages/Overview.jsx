import { profile, projects, experience } from "../data/content";
import { INCIDENTS, REPORTS, DATA_NOTICE } from "../data/socData";
import { Panel, Badge, StatusDot, PageHeader } from "../components/soc/ui";

const job = experience[0];

export default function Overview() {
  return (
    <div>
      <PageHeader
        eyebrow="soc overview"
        title={`${profile.firstName} ${profile.name.split(" ")[1]}`}
        desc="Security operations workspace — labs, investigations, detections."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Analyst card */}
        <Panel title="Analyst" subtitle="current session">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-mint-400/40 bg-mint-400/10 font-mono text-sm font-bold text-mint-300">HK</span>
            <div>
              <p className="font-semibold text-white">{profile.name}</p>
              <p className="text-xs text-slate-muted">{profile.title}</p>
            </div>
          </div>
          <dl className="mt-4 space-y-2 font-mono text-[11px]">
            <div className="flex justify-between"><dt className="text-slate-500">role</dt><dd className="text-slate-300">SOC Analyst (target)</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">current</dt><dd className="text-slate-300">{job.role}, {job.company}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">location</dt><dd className="text-slate-300">{profile.location}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">education</dt><dd className="text-right text-slate-300">BE.IT · Pokhara Univ.</dd></div>
          </dl>
          <a href="#profile" className="mt-4 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">view analyst profile →</a>
        </Panel>

        {/* Lab status */}
        <Panel title="SIEM Laboratories" subtitle="project activity">
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p.slug} className="flex items-start gap-2.5">
                <StatusDot tone={p.status === "Completed" ? "cyber" : "amber"} />
                <div className="min-w-0 flex-1">
                  <a href={`#project/${p.slug}`} className="block truncate text-sm font-medium text-slate-200 hover:text-mint-300">{p.title}</a>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-slate-500">{p.status} · {p.category}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#project/wazuh-siem-lab" className="mt-4 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">open lab case study →</a>
        </Panel>

      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* Incident queue summary */}
        <Panel title="Incident Queue" subtitle={`${INCIDENTS.length} training cases`}>
          <ul className="divide-y divide-ink-800/60">
            {INCIDENTS.map((c) => (
              <li key={c.caseId}>
                <a href={`#incident/${c.caseId.toLowerCase()}`} className="flex items-center gap-3 py-2.5 transition-colors hover:bg-ink-800/40">
                  <Badge tone={c.severity}>{c.severity}</Badge>
                  <span className="min-w-0 flex-1 truncate text-sm text-slate-200">{c.title}</span>
                  <span className="font-mono text-[10px] text-slate-600">{c.caseId}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#incidents" className="mt-3 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">open queue →</a>
        </Panel>

        {/* Recent documented activity */}
        <Panel title="Analyst Reports" subtitle="documentation status">
          <ul className="space-y-2.5">
            {REPORTS.map((r) => (
              <li key={r.id} className="rounded-md border border-ink-700/60 bg-ink-950/40 p-3">
                <p className="text-xs font-medium text-slate-200">{r.title}</p>
                <p className="mt-1 font-mono text-[10px] text-slate-500">{r.id} · {r.status}</p>
              </li>
            ))}
          </ul>
          <a href="#reports" className="mt-3 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">all reports →</a>
        </Panel>
      </div>

      {/* Honesty banner */}
      <div className="mt-4 rounded-lg border border-amber-400/25 bg-amber-400/5 px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300/80">data notice</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{DATA_NOTICE}</p>
      </div>
    </div>
  );
}

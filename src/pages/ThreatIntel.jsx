import { INTEL_FRAMEWORK, INTEL_SOURCES } from "../data/socData";
import { Panel, PageHeader, Badge } from "../components/soc/ui";

const TONE = { Learning: "Medium", Planned: "Info" };

export default function ThreatIntel() {
  return (
    <div>
      <PageHeader
        eyebrow="threat intelligence"
        title="Threat Intelligence"
        desc="Framework-level threat context applied to lab work. No live IOC feeds or fabricated indicators are connected."
      />

      <Panel title="MITRE ATT&CK Coverage" subtitle="tactics touched by current lab work">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-700/70 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                <th className="px-4 py-2.5 font-medium">Tactic</th>
                <th className="px-4 py-2.5 font-medium">Lab application</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {INTEL_FRAMEWORK.map((f) => (
                <tr key={f.tactic} className="border-b border-ink-800/60 last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-cyber-300">{f.tactic}</td>
                  <td className="px-4 py-3 text-xs text-slate-300">{f.labs}</td>
                  <td className="px-4 py-3"><Badge tone={TONE[f.status] || "Info"}>{f.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {INTEL_SOURCES.map((s) => (
          <Panel key={s.name} title={s.name}>
            <p className="text-xs leading-relaxed text-slate-400">{s.note}</p>
            <a href={s.url} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-[11px] text-mint-300 hover:text-mint-200">
              {s.url.replace("https://", "")} ↗
            </a>
          </Panel>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-ink-700/70 bg-ink-900/50 px-4 py-3">
        <p className="text-xs text-slate-500">
          Framework-level study only — IOC feeds and threat-actor tracking are planned learning areas.
        </p>
      </div>
    </div>
  );
}

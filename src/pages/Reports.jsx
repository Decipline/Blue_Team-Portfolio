import { REPORTS } from "../data/socData";
import { Panel, PageHeader, Badge, SampleTag } from "../components/soc/ui";

export default function Reports() {
  return (
    <div>
      <PageHeader
        eyebrow="analyst reports"
        title="Report Library"
        desc="Documentation-style reports on lab work and analysis methodology. These are working documents, not client-facing incident reports."
      >
        <SampleTag />
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {REPORTS.map((r) => (
          <Panel key={r.id} title={r.id} subtitle={r.date} className="flex flex-col">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold leading-snug text-white">{r.title}</h3>
            </div>
            <Badge tone="Medium" className="mt-2 w-fit">{r.status}</Badge>
            <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">{r.summary}</p>
            <div className="mt-4 border-t border-ink-700/60 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">sections</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {r.sections.map((s) => (
                  <span key={s} className="rounded bg-ink-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">{s}</span>
                ))}
              </div>
            </div>
          </Panel>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-slate-500">
        Working documents live in the <a href="https://github.com/Decipline/SOC-Blue-Team" target="_blank" rel="noreferrer" className="text-mint-300 hover:text-mint-200">SOC-Blue-Team repository ↗</a>
      </p>
    </div>
  );
}

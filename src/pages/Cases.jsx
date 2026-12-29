import { INCIDENTS } from "../data/socData";
import { Panel, PageHeader, Badge, SampleTag } from "../components/soc/ui";

// Investigation Cases — case-file index emphasizing analyst work product.
export default function Cases() {
  return (
    <div>
      <PageHeader
        eyebrow="investigation cases"
        title="Case Files"
        desc="Documented investigations with evidence links, analyst notes, and ATT&CK mapping. All are training scenarios from labeled sample data."
      >
        <SampleTag />
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-3">
        {INCIDENTS.map((c) => (
          <Panel key={c.caseId} className="flex flex-col">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-mint-400">{c.caseId}</span>
              <Badge tone={c.severity}>{c.severity}</Badge>
            </div>
            <h3 className="mt-2 font-display font-semibold text-white">{c.title}</h3>
            <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-400">{c.summary}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.mitre.map((m) => (
                <span key={m} className="rounded bg-ink-800 px-2 py-0.5 font-mono text-[9px] text-cyber-300">{m}</span>
              ))}
            </div>

            <div className="mt-3 border-t border-ink-700/60 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">evidence events</p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{c.evidenceEventIds.length} correlated sample events</p>
            </div>

            <a
              href={`#incident/${c.caseId.toLowerCase()}`}
              className="mt-4 inline-flex items-center justify-center rounded-md border border-mint-400/40 bg-mint-400/10 px-4 py-2 text-xs font-medium text-mint-300 transition-colors hover:bg-mint-400/20"
            >
              Open investigation →
            </a>
          </Panel>
        ))}
      </div>
    </div>
  );
}

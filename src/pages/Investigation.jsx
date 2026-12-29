import { INCIDENTS, SAMPLE_EVENTS } from "../data/socData";
import { Panel, PageHeader, Badge, SampleTag } from "../components/soc/ui";

// Investigation workspace — renders one training case in full.
export default function Investigation({ caseId }) {
  const c = INCIDENTS.find((i) => i.caseId.toLowerCase() === caseId);

  if (!c) {
    return (
      <div>
        <PageHeader eyebrow="investigation" title="Case not found" />
        <a href="#incidents" className="font-mono text-sm text-mint-300 hover:text-mint-200">← back to incident queue</a>
      </div>
    );
  }

  const evidence = SAMPLE_EVENTS.filter((e) => c.evidenceEventIds.includes(e.id));
  const others = INCIDENTS.filter((i) => i.caseId !== c.caseId);

  return (
    <div>
      <PageHeader
        eyebrow={`investigation · ${c.caseId}`}
        title={c.title}
        desc={c.summary}
      >
        <div className="flex items-center gap-2">
          <Badge tone={c.severity}>{c.severity}</Badge>
          <Badge tone="Info">{c.status}</Badge>
          <SampleTag />
        </div>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-4 lg:col-span-2">
          <Panel title="Case Summary">
            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                ["Case ID", c.caseId],
                ["Status", c.status],
                ["Severity", c.severity],
                ["Detection source", c.source],
                ["Host", c.host],
                ["Assigned analyst", c.analyst],
                ["Last updated", c.updated],
                ["Classification", c.classification],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md border border-ink-700/60 bg-ink-950/40 px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{k}</dt>
                  <dd className="mt-0.5 text-sm text-slate-200">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title="Evidence" subtitle="correlated sample events">
            <div className="space-y-2">
              {evidence.map((e) => (
                <div key={e.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-md border border-ink-700/60 bg-ink-950/40 px-3.5 py-2.5 font-mono text-[11px]">
                  <span className="text-slate-500">{e.ts}</span>
                  <span className="font-semibold text-mint-300">EID {e.eventId}</span>
                  <span className="text-slate-400">{e.channel}</span>
                  <span className="text-slate-500">{e.host}</span>
                  <span className="ml-auto max-w-64 truncate text-slate-400">{e.summary}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Investigation Timeline">
            <ol className="space-y-3">
              {[
                ["Detection", "Sample event pattern identified during lab dataset review."],
                ["Triage", "Severity and initial classification assigned."],
                ["Analysis", "Event correlation and parent/child process review."],
                ["Documentation", "Notes recorded in case file and lab repository."],
                ...(c.status.startsWith("Open") ? [["Current", "Analysis in progress — awaiting additional lab telemetry."]] : []),
              ].map(([step, desc], i) => (
                <li key={step} className="flex gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-mint-400/30 bg-mint-400/10 font-mono text-[10px] font-semibold text-mint-300">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{step}</p>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        </div>

        {/* Side column */}
        <div className="space-y-4">
          <Panel title="MITRE ATT&CK Mapping">
            <ul className="space-y-2">
              {c.mitre.map((m) => (
                <li key={m} className="rounded-md border border-ink-700/60 bg-ink-950/40 px-3 py-2 font-mono text-[11px] text-cyber-300">{m}</li>
              ))}
            </ul>
            <p className="mt-2 text-[10px] text-slate-600">tactic-level mapping for learning purposes</p>
          </Panel>

          <Panel title="Analyst Notes">
            <ul className="space-y-2.5">
              {c.notes.map((n) => (
                <li key={n} className="flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint-400" />
                  {n}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Escalation Recommendation">
            <p className="text-sm leading-relaxed text-slate-400">{c.escalation}</p>
          </Panel>

          <Panel title="Related Cases">
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.caseId}>
                  <a href={`#incident/${o.caseId.toLowerCase()}`} className="block rounded-md border border-ink-700/60 bg-ink-950/40 px-3 py-2.5 transition-colors hover:border-mint-400/40">
                    <p className="font-mono text-[10px] text-mint-400">{o.caseId}</p>
                    <p className="mt-0.5 truncate text-xs font-medium text-slate-200">{o.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-amber-400/25 bg-amber-400/5 px-4 py-3">
        <p className="text-xs leading-relaxed text-slate-400">
          This is a training scenario built from labeled sample data — it demonstrates investigation methodology, not a real security incident.
        </p>
      </div>
    </div>
  );
}

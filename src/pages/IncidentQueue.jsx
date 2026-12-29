import { useMemo, useState } from "react";
import { INCIDENTS } from "../data/socData";
import { Panel, PageHeader, Badge, SampleTag, DataTable } from "../components/soc/ui";

const SEVERITIES = ["All", "Critical", "High", "Medium", "Low"];
const STATUSES = ["All", ...new Set(INCIDENTS.map((i) => i.status))];

export default function IncidentQueue() {
  const [sev, setSev] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortDesc, setSortDesc] = useState(true);

  const rows = useMemo(() => {
    let list = INCIDENTS.filter(
      (i) => (sev === "All" || i.severity === sev) && (status === "All" || i.status === status)
    );
    list = [...list].sort((a, b) =>
      sortDesc ? b.updated.localeCompare(a.updated) : a.updated.localeCompare(b.updated)
    );
    return list;
  }, [sev, status, sortDesc]);

  const columns = [
    { key: "caseId", label: "Case ID", render: (r) => <span className="font-mono text-xs text-mint-300">{r.caseId}</span> },
    { key: "title", label: "Title", render: (r) => <span className="font-medium text-slate-100">{r.title}</span> },
    { key: "severity", label: "Severity", render: (r) => <Badge tone={r.severity}>{r.severity}</Badge> },
    { key: "status", label: "Status", render: (r) => <span className="text-xs text-slate-400">{r.status}</span> },
    { key: "source", label: "Detection Source", render: (r) => <span className="text-xs text-slate-400">{r.source}</span> },
    { key: "host", label: "Host", render: (r) => <span className="font-mono text-[11px] text-slate-400">{r.host}</span> },
    { key: "analyst", label: "Analyst", render: (r) => <span className="text-xs text-slate-400">{r.analyst}</span> },
    { key: "updated", label: "Updated", render: (r) => <span className="font-mono text-[11px] text-slate-500">{r.updated}</span> },
  ];

  const sel = "rounded-md border border-ink-600 bg-ink-900/70 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 outline-none focus:border-mint-400/60";

  return (
    <div>
      <PageHeader
        eyebrow="incident queue"
        title="Incident Queue"
        desc="Case management view of documented training investigations. Open a case for the full investigation workspace."
      >
        <SampleTag />
      </PageHeader>

      <Panel pad={false}>
        <div className="flex flex-wrap items-center gap-2 border-b border-ink-700/60 p-3">
          <select value={sev} onChange={(e) => setSev(e.target.value)} className={sel} aria-label="Filter by severity">
            {SEVERITIES.map((s) => <option key={s} value={s}>Severity: {s}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={sel} aria-label="Filter by status">
            {STATUSES.map((s) => <option key={s} value={s}>Status: {s}</option>)}
          </select>
          <button
            onClick={() => setSortDesc((v) => !v)}
            className="rounded-md border border-ink-600 px-3 py-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-mint-400/40 hover:text-mint-300"
          >
            updated {sortDesc ? "↓" : "↑"}
          </button>
          <span className="ml-auto font-mono text-[11px] text-slate-500">{rows.length} case{rows.length === 1 ? "" : "s"}</span>
        </div>

        <DataTable
          columns={columns}
          rows={rows}
          onRowClick={(r) => (window.location.hash = `incident/${r.caseId.toLowerCase()}`)}
        />

        <div className="border-t border-ink-700/60 px-4 py-2.5">
          <p className="text-[11px] text-slate-500">
            All cases are training scenarios built from the labeled sample event dataset — not real incidents.
          </p>
        </div>
      </Panel>
    </div>
  );
}

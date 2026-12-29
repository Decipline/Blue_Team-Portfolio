import { DETECTIONS, DATA_NOTICE } from "../data/socData";
import { Panel, PageHeader, Badge, SampleTag } from "../components/soc/ui";

const STATUS_TONE = {
  "Proposed example": "Medium",
  "Documented in lab": "Low",
  "Reference only — Sysmon not yet deployed in labs": "Info",
};

export default function Detections() {
  return (
    <div>
      <PageHeader
        eyebrow="detection engineering"
        title="Detection Catalog"
        desc="Detection logic, Event ID watches, and SPL examples. Every item is labeled by verification status — proposed examples are not claimed as tested."
      >
        <SampleTag />
      </PageHeader>

      <div className="space-y-4">
        {DETECTIONS.map((d) => (
          <Panel key={d.name} title={d.name} subtitle={d.type}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={STATUS_TONE[d.status] || "Info"}>{d.status}</Badge>
              {d.mitre !== "—" && <Badge tone="Info">ATT&CK {d.mitre}</Badge>}
            </div>
            <pre className="mt-3 overflow-x-auto rounded-md border border-ink-700/70 bg-ink-950/70 p-3 font-mono text-[11px] leading-relaxed text-mint-200/90">{d.logic}</pre>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">false-positive considerations</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{d.fp}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">status</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {d.status === "Documented in lab"
                    ? "Covered in lab documentation."
                    : d.status.startsWith("Reference")
                      ? "Concept reference — tooling not yet deployed in labs."
                      : "Proposed logic — documented for review, not yet validated against lab telemetry."}
                </p>
              </div>
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-ink-700/70 bg-ink-900/50 px-4 py-3">
        <p className="text-xs text-slate-500">{DATA_NOTICE} “Proposed example” items are draft logic, not validated detections.</p>
      </div>
    </div>
  );
}

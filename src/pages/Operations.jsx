import { skillCategories } from "../data/content";
import { DETECTIONS, DATA_NOTICE } from "../data/socData";
import { Panel, PageHeader, Badge } from "../components/soc/ui";

// Security Operations — the "what I do" landing: monitoring, triage,
// investigation methodology, and pointers into the working tools.
export default function Operations() {
  const monitored = skillCategories.find((c) => c.name === "Security Monitoring");
  const siem = skillCategories.find((c) => c.name === "SIEM");
  const win = skillCategories.find((c) => c.name === "Windows Security");

  const disciplines = [
    {
      title: "Security Monitoring",
      body: "Reviewing logs, alerts, and security events to establish what normal looks like and flag anomalies — practiced in the Wazuh and Splunk labs.",
      skills: monitored?.items.map((i) => i.name) || [],
      link: { href: "#project/wazuh-siem-lab", label: "Wazuh Lab" },
    },
    {
      title: "Alert Investigation & Triage",
      body: "Structured triage of suspicious events: severity assessment, evidence collection, timeline building, and documentation — trained via TryHackMe SOC L1 rooms.",
      skills: ["Alert triage", "Severity assessment", "Evidence collection", "Case documentation"],
      link: { href: "#incidents", label: "Incident Queue" },
    },
    {
      title: "Windows Telemetry Analysis",
      body: "Reading Windows Security events — process creation (4688), logons (4624/4625), service installs (7045), audit clears (1102) — and correlating parent/child process trees.",
      skills: win?.items.map((i) => i.name) || [],
      link: { href: "#events", label: "Event Explorer" },
    },
    {
      title: "Detection Engineering (learning)",
      body: "Drafting detection logic in SPL and Event ID watches, with false-positive considerations and MITRE ATT&CK mapping. Examples are labeled proposed vs documented.",
      skills: ["SPL", "Event ID watches", "ATT&CK mapping", "FP tuning"],
      link: { href: "#detections", label: "Detection Engineering" },
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="security operations"
        title="Operations Overview"
        desc="How Hemant approaches SOC work — the disciplines, the tools, and the honest state of each capability."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {disciplines.map((d) => (
          <Panel key={d.title} title={d.title}>
            <p className="text-sm leading-relaxed text-slate-muted">{d.body}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {d.skills.map((s) => (
                <span key={s} className="rounded bg-ink-800 px-2 py-1 font-mono text-[10px] text-slate-400">{s}</span>
              ))}
            </div>
            <a href={d.link.href} className="mt-4 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">
              {d.link.label} →
            </a>
          </Panel>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="SIEM Platforms" subtitle="lab-level experience">
          <ul className="space-y-3">
            {siem?.items.map((s) => (
              <li key={s.name} className="flex items-center justify-between rounded-md border border-ink-700/60 bg-ink-950/40 px-3.5 py-2.5">
                <span className="text-sm text-slate-200">{s.name}</span>
                <Badge tone={s.level === "Lab experience" ? "Medium" : "Info"}>{s.level}</Badge>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            Both platforms are exercised in personal labs — no production SIEM deployment is claimed.
          </p>
        </Panel>

        <Panel title="Detection Pipeline Status" subtitle={`${DETECTIONS.length} documented items`}>
          <ul className="space-y-2">
            {DETECTIONS.slice(0, 4).map((d) => (
              <li key={d.name} className="flex items-center justify-between gap-3 rounded-md border border-ink-700/60 bg-ink-950/40 px-3.5 py-2.5">
                <span className="truncate text-xs text-slate-300">{d.name}</span>
                <Badge tone={d.status === "Documented in lab" ? "Low" : "Medium"}>{d.status}</Badge>
              </li>
            ))}
          </ul>
          <a href="#detections" className="mt-3 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">full detection catalog →</a>
        </Panel>
      </div>

      <div className="mt-4 rounded-lg border border-ink-700/70 bg-ink-900/50 px-4 py-3">
        <p className="text-xs leading-relaxed text-slate-500">{DATA_NOTICE}</p>
      </div>
    </div>
  );
}

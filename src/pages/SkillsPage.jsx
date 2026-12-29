import { useMemo, useState } from "react";
import { skillCategories, projects } from "../data/content";
import { Panel, PageHeader } from "../components/soc/ui";

const LEVEL_ORDER = ["Professional experience", "Lab experience", "Working Experience", "Developing", "Foundational"];
const LEVEL_TONE = {
  "Professional experience": "text-cyber-300 border-cyber-400/40",
  "Lab experience": "text-mint-300 border-mint-400/40",
  "Working Experience": "text-slate-300 border-slate-500/40",
  "Developing": "text-amber-300 border-amber-400/40",
  "Foundational": "text-slate-400 border-slate-600/40",
};

const ICONS = {
  siem: "M3 4h18v12H3zM8 20h8M12 16v4M7 9l3 2.5L7 14M13 14h4",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4M7 9l2.5 2.5L7 14M13 14h4",
  windows: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  network: "M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 9v3M8.5 17.5 12 12M15.5 17.5 12 12",
  os: "M4 5h16v11H4zM8 20h8M12 16v4",
  infra: "M4 11l8-6 8 6M6 10v9M18 10v9M10 10v9M14 10v9M3 20h18",
  tools: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.1-2.1 2.6-3z",
};

function relatedProjects(name) {
  const s = name.toLowerCase();
  return projects.filter((p) => {
    const hay = `${p.title} ${p.technologies.join(" ")} ${p.category}`.toLowerCase();
    if (s.includes("splunk")) return hay.includes("splunk");
    if (s.includes("wazuh") || s.includes("siem")) return hay.includes("wazuh") || hay.includes("siem");
    if (s.includes("event") || s.includes("windows") || s.includes("process")) return hay.includes("event") || hay.includes("windows");
    if (["tcp/ip", "dns", "http", "firewall", "vlan", "network", "gpon", "onu", "olt", "isp"].some((k) => s.includes(k))) return true;
    return false;
  });
}

export default function SkillsPage() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState({});

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return skillCategories;
    return skillCategories
      .map((c) => ({ ...c, items: c.items.filter((i) => i.name.toLowerCase().includes(term)) }))
      .filter((c) => c.items.length);
  }, [q]);

  const toggle = (n) => setOpen((o) => ({ ...o, [n]: !o[n] }));

  return (
    <div>
      <PageHeader
        eyebrow="technical skills"
        title="Competency Matrix"
        desc={"Qualitative proficiency levels — no fabricated percentages. Expand a category for details and related lab projects."}
      />

      <div className="mb-4 max-w-md">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter skills…"
          aria-label="Filter skills"
          className="w-full rounded-md border border-ink-600 bg-ink-900/70 px-3.5 py-2 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-mint-400/60"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((cat) => {
          const isOpen = q.trim() ? true : open[cat.name] !== false;
          return (
            <Panel key={cat.name} pad={false}>
              <button
                onClick={() => toggle(cat.name)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
              >
                <svg className="h-4.5 w-4.5 text-cyber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ICONS[cat.icon] || ICONS.tools} />
                </svg>
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-white">{cat.name}</span>
                  <span className="block font-mono text-[10px] text-slate-500">{cat.items.length} skills</span>
                </span>
                <svg className={`h-4 w-4 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="border-t border-ink-700/60 px-4 py-3.5">
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {cat.items.map((item) => {
                        const rel = relatedProjects(item.name);
                        return (
                          <div key={item.name} className="rounded-md border border-ink-700/60 bg-ink-950/50 px-3 py-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm text-slate-200">{item.name}</span>
                              <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide ${LEVEL_TONE[item.level] || LEVEL_TONE["Foundational"]}`}>
                                {item.level}
                              </span>
                            </div>
                            {rel.length > 0 && (
                              <p className="mt-1 font-mono text-[9px] text-slate-600">
                                labs: {rel.map((p) => p.title.split(" ")[0]).join(", ")}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>

      <Panel title="Proficiency Legend" className="mt-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
          {LEVEL_ORDER.map((l) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full border ${LEVEL_TONE[l]}`} />
              {l}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}

import { learningPath, certifications, tryhackmeProfile } from "../data/content";
import { Panel, PageHeader, Badge } from "../components/soc/ui";

const allRooms = learningPath.flatMap((p) => p.items);

export default function CertificationsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="certifications & training"
        title="Learning & Credentials"
        desc="TryHackMe room completions are learning achievements — clearly separated from professional certifications."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="TryHackMe Learning Path" subtitle={`${allRooms.length} rooms completed`}>
          <a href={tryhackmeProfile} target="_blank" rel="noreferrer" className="mb-4 inline-block font-mono text-xs text-mint-300 hover:text-mint-200">
            tryhackme.com/p/hemantjungkhadka ↗
          </a>
          <ol className="space-y-5">
            {learningPath.map((phase, pi) => (
              <li key={phase.phase} className="relative pl-5">
                <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full border-2 border-mint-400 bg-ink-950" />
                {pi < learningPath.length - 1 && <span className="absolute left-[3px] top-4 h-full w-px bg-ink-600" />}
                <p className="font-mono text-[10px] uppercase tracking-widest text-cyber-300">{phase.phase}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {phase.items.map((room) => (
                    <li key={room} className="rounded-md border border-ink-700/60 bg-ink-950/50 px-2.5 py-1 text-[11px] text-slate-300">
                      {room}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Panel>

        <div className="space-y-4">
          {certifications.map((c) => (
            <Panel key={c.name} title={c.name} subtitle={c.issuer}>
              <Badge tone="Medium">{c.type}</Badge>
              <p className="mt-2 text-sm text-slate-400">{c.description}</p>
            </Panel>
          ))}
          <Panel title="Credential Policy">
            <p className="text-xs leading-relaxed text-slate-500">
              TryHackMe rooms are listed as training achievements only — earned certifications appear here with verification links.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}

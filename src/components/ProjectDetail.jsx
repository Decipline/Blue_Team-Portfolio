import { useEffect } from "react";
import { projects, profile } from "../data/content";
import Reveal from "./Reveal";

const STATUS_STYLES = {
  "In Progress": "border-amber-400/40 bg-amber-400/10 text-amber-300",
  Completed: "border-cyber-400/40 bg-cyber-400/10 text-cyber-300",
};

// Simple honest architecture schematic — boxes and arrows, no fake metrics.
function ArchitectureDiagram({ project }) {
  const isSplunk = project.slug.includes("splunk");
  const isWazuh = project.slug.includes("wazuh");
  const nodes = isWazuh
    ? ["Endpoint\n(Win10 + agent)", "Wazuh Manager", "Wazuh Indexer", "Dashboard\n(alerts/events)"]
    : isSplunk
      ? ["Win10 VM\n(Universal Fwd)", "Splunk Enterprise", "Indexes", "Searches\n(SPL)"]
      : ["Win10 VM", "Event Viewer\n(Security log)", "Event IDs", "Analysis\nnotes"];

  return (
    <div className="overflow-x-auto rounded-xl border border-ink-700 bg-ink-950/60 p-5">
      <div className="flex min-w-max items-center gap-3">
        {nodes.map((n, i) => (
          <div key={n} className="flex items-center gap-3">
            <div className="w-32 rounded-lg border border-mint-400/30 bg-ink-800/80 px-3 py-2.5 text-center">
              <p className="whitespace-pre-line font-mono text-[10px] leading-relaxed text-mint-200">{n}</p>
            </div>
            {i < nodes.length - 1 && (
              <svg className="h-4 w-4 shrink-0 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-[10px] text-slate-600">
        schematic — lab topology, not a production architecture
      </p>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <section className="glass rounded-xl p-6">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-mint-300">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function ProjectDetail({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [slug]);

  if (!project) return null;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.slug !== slug);

  return (
    <div className="mx-auto max-w-5xl px-1 pb-10 pt-2">
      {/* Breadcrumb + status */}
      <Reveal>
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-500">
          <a href="#overview" className="transition-colors hover:text-mint-300">← SOC Overview</a>
          <span className="mx-2 text-slate-700">/</span>
          <span className="text-slate-400">{project.id}</span>
        </nav>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">case study · {project.category}</p>
            <h1 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">{project.title}</h1>
          </div>
          <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${STATUS_STYLES[project.status]}`}>
            {project.status}
          </span>
        </div>
      </Reveal>

      <div className="mt-10 space-y-6">
        <Reveal>
          <Block title="Overview">
            <p className="text-sm leading-relaxed text-slate-300">{project.objective}</p>
          </Block>
        </Reveal>

        <Reveal delay={60}>
          <Block title="Environment">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.environment.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-400" />
                  {e}
                </li>
              ))}
            </ul>
          </Block>
        </Reveal>

        <Reveal delay={80}>
          <Block title="Architecture">
            <ArchitectureDiagram project={project} />
          </Block>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={100}>
            <Block title="Technologies">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="rounded-md border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono text-xs text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </Block>
          </Reveal>
          <Reveal delay={140}>
            <Block title="Investigation Methodology">
              <p className="text-sm leading-relaxed text-slate-400">{project.methodology}</p>
            </Block>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <Block title="Implementation Workflow">
            <ol className="space-y-3">
              {project.workflow.map((step, i) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-mint-400/30 bg-mint-400/10 font-mono text-xs font-semibold text-mint-300">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm text-slate-300">{step}</span>
                </li>
              ))}
            </ol>
          </Block>
        </Reveal>

        <Reveal delay={180}>
          <Block title="Screenshots & Evidence">
            <div className="rounded-lg border border-dashed border-ink-600 bg-ink-900/50 p-6 text-center">
              <svg className="mx-auto h-8 w-8 text-ink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4 18 5-5 3 3 4-4 4 4"/></svg>
              <p className="mt-3 text-sm text-slate-400">{project.screenshotsNote}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-mono text-xs text-mint-300 underline underline-offset-4 hover:text-mint-200"
              >
                Check the repository for updates ↗
              </a>
            </div>
          </Block>
        </Reveal>

        <Reveal delay={200}>
          <Block title="Lessons Learned">
            {project.lessons.length > 0 ? (
              <ul className="space-y-2">
                {project.lessons.map((l) => (
                  <li key={l} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-400" />
                    {l}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">
                This lab is still in progress — lessons learned will be documented
                in the repository as the work completes. No retrospective claims
                are made here.
              </p>
            )}
          </Block>
        </Reveal>

        {/* Actions */}
        <Reveal delay={220}>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-mint-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-mint-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.11-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.35.78 1.05.78 2.12v3.15c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
              View Documentation
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-ink-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-mint-400/50 hover:text-mint-300"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>

        {/* Prev / next */}
        <Reveal delay={240}>
          <div className="grid gap-4 border-t border-ink-700/60 pt-8 sm:grid-cols-2">
            <a
              href={`#project/${prev.slug}`}
              className="group rounded-xl border border-ink-700 bg-ink-900/50 p-5 transition-colors hover:border-mint-400/40"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">← previous</p>
              <p className="mt-1 text-sm font-semibold text-slate-200 transition-colors group-hover:text-mint-300">{prev.title}</p>
            </a>
            <a
              href={`#project/${next.slug}`}
              className="group rounded-xl border border-ink-700 bg-ink-900/50 p-5 text-right transition-colors hover:border-mint-400/40"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">next →</p>
              <p className="mt-1 text-sm font-semibold text-slate-200 transition-colors group-hover:text-mint-300">{next.title}</p>
            </a>
          </div>
        </Reveal>

        {/* Related */}
        <Reveal delay={260}>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">related projects</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={`#project/${r.slug}`}
                  className="glass group rounded-xl p-5 transition-colors hover:border-mint-400/40"
                >
                  <p className="font-mono text-[10px] text-mint-400">{r.id}</p>
                  <p className="mt-1 font-semibold text-white transition-colors group-hover:text-mint-300">{r.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">{r.objective}</p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

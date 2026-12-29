import { useEffect, useMemo, useRef, useState } from "react";
import { NAV } from "../routes.jsx";
import { projects, profile } from "../data/content";
import { INCIDENTS } from "../data/socData";

// Global command palette (Ctrl/Cmd+K). Searches platform pages, projects,
// investigation cases and external links. Full keyboard navigation.

function buildCommands() {
  const cmds = NAV.map((n) => ({
    type: "Page",
    label: n.label,
    hint: n.id,
    action: () => (window.location.hash = n.id),
  }));

  for (const p of projects) {
    cmds.push({
      type: "Project",
      label: p.title,
      hint: `#project/${p.slug}`,
      action: () => (window.location.hash = `project/${p.slug}`),
    });
  }
  for (const c of INCIDENTS) {
    cmds.push({
      type: "Case",
      label: `${c.caseId} — ${c.title}`,
      hint: `#incident/${c.caseId.toLowerCase()}`,
      action: () => (window.location.hash = `incident/${c.caseId.toLowerCase()}`),
    });
  }

  cmds.push(
    { type: "Page", label: "Analyst Profile", hint: "profile", action: () => (window.location.hash = "profile") },
    { type: "Page", label: "CV / Resume", hint: "?cv=1", action: () => window.open("/?cv=1", "_blank") },
    { type: "Link", label: "GitHub Profile", hint: "github.com/Decipline", action: () => window.open(profile.github, "_blank") },
    { type: "Link", label: "LinkedIn Profile", hint: "linkedin.com/in/hemantkhadka", action: () => window.open(profile.linkedin, "_blank") },
    { type: "Link", label: "TryHackMe Profile", hint: "tryhackme.com", action: () => window.open(profile.tryhackme, "_blank") },
    { type: "Link", label: "SOC-Blue-Team Repository", hint: "github.com/Decipline/SOC-Blue-Team", action: () => window.open(profile.repo, "_blank") },
    { type: "Action", label: "Ask the Portfolio Assistant", hint: "opens chat", action: () => window.dispatchEvent(new CustomEvent("open-assistant")) },
  );
  return cmds;
}

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const commands = useMemo(() => buildCommands(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [query, commands]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    const el = listRef.current?.children[index];
    el?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const run = (cmd) => {
    onClose();
    cmd.action();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) {
      e.preventDefault();
      run(results[index]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-ink-950/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="glass w-full max-w-lg overflow-hidden rounded-xl shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-ink-700 px-4">
          <svg className="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, links…"
            aria-label="Search commands"
            className="w-full bg-transparent py-3.5 text-sm text-slate-200 placeholder-slate-600 outline-none"
          />
          <kbd className="rounded border border-ink-600 bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">esc</kbd>
        </div>

        <ul ref={listRef} className="max-h-80 overflow-y-auto py-2" role="listbox">
          {results.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-slate-500">No results for "{query}"</li>
          )}
          {results.map((cmd, i) => (
            <li key={`${cmd.type}-${cmd.label}`} role="option" aria-selected={i === index}>
              <button
                onClick={() => run(cmd)}
                onMouseEnter={() => setIndex(i)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                  i === index ? "bg-mint-400/10 text-white" : "text-slate-300"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-500">{cmd.type}</span>
                  {cmd.label}
                </span>
                <span className="truncate font-mono text-[10px] text-slate-600">{cmd.hint}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 border-t border-ink-700 px-4 py-2 font-mono text-[10px] text-slate-600">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}

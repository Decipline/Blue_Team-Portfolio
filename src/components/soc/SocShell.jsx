import { useEffect, useState } from "react";
import { NAV, NavIcon, routeLabel } from "../../routes.jsx";
import { profile } from "../../data/content";
import CommandPalette from "../CommandPalette";

// Enterprise application shell: collapsible sidebar + topbar + workspace.
export default function SocShell({ route, children, right }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    const onOpen = () => setPaletteOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => setMobileOpen(false), [route]);

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-14 items-center gap-2.5 border-b border-ink-700/70 px-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-mint-400/40 bg-mint-400/10 font-mono text-xs font-bold text-mint-300">
          HK
        </span>
        <div className={collapsed ? "hidden" : ""}>
          <p className="font-display text-[13px] font-bold leading-tight text-white">{profile.name}</p>
          <p className="font-mono text-[9px] uppercase tracking-widest text-mint-400">Security Operations</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="SOC platform">
        <p className={`px-2 pb-2 font-mono text-[9px] uppercase tracking-[0.25em] text-slate-600 ${collapsed ? "hidden" : ""}`}>
          workspace
        </p>
        <ul className="space-y-0.5">
          {NAV.map((item) => {
            const active = route === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.path}
                  title={collapsed ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-md px-2.5 py-2 text-[13px] transition-colors ${
                    active
                      ? "border-l-2 border-mint-400 bg-mint-400/10 font-medium text-mint-200"
                      : "border-l-2 border-transparent text-slate-400 hover:bg-ink-800/70 hover:text-slate-200"
                  }`}
                >
                  <NavIcon name={item.icon} className={`h-4 w-4 shrink-0 ${active ? "text-mint-300" : "text-slate-500 group-hover:text-slate-300"}`} />
                  <span className={collapsed ? "hidden" : "truncate"}>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Sidebar collapse handled in topbar on desktop */}
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-ink-950 text-slate-200">
      {/* Desktop sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-ink-700/70 bg-ink-900/80 transition-all duration-300 md:block ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-ink-950/70" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-ink-700 bg-ink-900">
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-ink-700/70 bg-ink-900/60 px-4 backdrop-blur">
          <button
            className="flex h-9 w-9 items-center justify-center rounded-md border border-ink-600 text-slate-400 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-ink-600 text-slate-400 transition-colors hover:text-mint-300 md:flex"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 6-6 6 6 6"/></svg>
          </button>

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="hidden items-center gap-2 font-mono text-xs text-slate-500 sm:flex">
            <span className="text-slate-600">soc-platform</span>
            <span className="text-slate-700">/</span>
            <span className="text-mint-300">{routeLabel(route)}</span>
          </nav>

          <div className="flex-1" />

          {/* Global search */}
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex items-center gap-2 rounded-md border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono text-xs text-slate-400 transition-colors hover:border-mint-400/40 hover:text-mint-300"
            aria-label="Global search (Ctrl+K)"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <span className="hidden sm:inline">Search platform…</span>
            <kbd className="hidden rounded border border-ink-600 bg-ink-900 px-1 py-0.5 text-[9px] sm:inline">Ctrl K</kbd>
          </button>

          {/* Notifications — honest empty state */}
          <div className="group relative">
            <button
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-ink-600 text-slate-400 transition-colors hover:text-mint-300"
              aria-label="Notifications"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 0 1-3.4 0"/></svg>
            </button>
            <div className="invisible absolute right-0 top-11 w-64 rounded-lg border border-ink-600 bg-ink-900 p-3 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">notifications</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                No live alerting is connected. This is a portfolio platform —
                events shown are labeled sample data.
              </p>
            </div>
          </div>

          {/* Profile */}
          <a
            href="#profile"
            className="flex items-center gap-2 rounded-md border border-ink-600 py-1 pl-1 pr-2.5 transition-colors hover:border-mint-400/50"
            aria-label="Analyst profile"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded bg-mint-400/15 font-mono text-[10px] font-bold text-mint-300">HK</span>
            <span className="hidden text-xs font-medium text-slate-300 sm:inline">{profile.firstName}</span>
          </a>
        </header>

        {/* Workspace */}
        <main className="flex-1 overflow-y-auto">
          <div className={`mx-auto w-full px-4 py-6 sm:px-6 ${right ? "max-w-[1400px]" : "max-w-6xl"}`}>
            <div className={right ? "grid gap-6 xl:grid-cols-[1fr_300px]" : ""}>
              <div className="min-w-0">{children}</div>
              {right && <aside className="hidden xl:block">{right}</aside>}
            </div>
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

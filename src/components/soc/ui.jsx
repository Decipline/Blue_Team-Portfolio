// Shared SOC-platform UI primitives.

export function Panel({ title, subtitle, actions, children, className = "", pad = true }) {
  return (
    <section className={`rounded-lg border border-ink-700/80 bg-ink-900/60 ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-700/60 px-4 py-3">
          <div>
            {title && <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">{title}</h2>}
            {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className={pad ? "p-4" : ""}>{children}</div>
    </section>
  );
}

const SEV_STYLES = {
  Critical: "border-red-400/50 bg-red-400/10 text-red-300",
  High: "border-orange-400/50 bg-orange-400/10 text-orange-300",
  Medium: "border-amber-400/50 bg-amber-400/10 text-amber-300",
  Low: "border-cyber-400/40 bg-cyber-400/10 text-cyber-300",
  Info: "border-ink-600 bg-ink-800 text-slate-400",
};

export function Badge({ children, tone = "Info", className = "" }) {
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${SEV_STYLES[tone] || SEV_STYLES.Info} ${className}`}>
      {children}
    </span>
  );
}

export function StatusDot({ tone = "mint" }) {
  const colors = { mint: "bg-mint-400", cyber: "bg-cyber-400", amber: "bg-amber-400", red: "bg-red-400", slate: "bg-slate-500" };
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${colors[tone] || colors.slate}`} />;
}

export function DataTable({ columns, rows, onRowClick, empty = "No records." }) {
  if (!rows.length) {
    return <p className="px-4 py-8 text-center text-sm text-slate-500">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-ink-700/70 font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {columns.map((c) => (
              <th key={c.key} className={`px-4 py-2.5 font-medium ${c.className || ""}`}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.id || i}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`border-b border-ink-800/60 transition-colors last:border-0 ${
                onRowClick ? "cursor-pointer hover:bg-ink-800/50" : ""
              }`}
            >
              {columns.map((c) => (
                <td key={c.key} className={`px-4 py-2.5 align-top ${c.cellClass || "text-slate-300"}`}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PageHeader({ eyebrow, title, desc, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mint-400">{eyebrow}</p>
        <h1 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-sm text-slate-muted">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export function SampleTag() {
  return (
    <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-amber-300">
      sample data
    </span>
  );
}

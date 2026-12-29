import { Fragment, useMemo, useState } from "react";
import { SAMPLE_EVENTS, EVENT_ID_REFERENCE, DATA_NOTICE } from "../data/socData";
import { Panel, PageHeader, SampleTag, Badge } from "../components/soc/ui";

const HOSTS = [...new Set(SAMPLE_EVENTS.map((e) => e.host))];
const USERS = [...new Set(SAMPLE_EVENTS.map((e) => e.user))];
const RESULTS = [...new Set(SAMPLE_EVENTS.map((e) => e.result))];
const TIME_RANGES = ["All time", "Last 4 hours", "Last 24 hours", "Dec 20 AM", "Dec 20 PM"];

export default function EventExplorer() {
  const [q, setQ] = useState("");
  const [eventId, setEventId] = useState("All");
  const [host, setHost] = useState("All");
  const [user, setUser] = useState("All");
  const [result, setResult] = useState("All");
  const [range, setRange] = useState("All time");
  const [expanded, setExpanded] = useState(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return SAMPLE_EVENTS.filter((e) => {
      if (eventId !== "All" && String(e.eventId) !== eventId) return false;
      if (host !== "All" && e.host !== host) return false;
      if (user !== "All" && e.user !== user) return false;
      if (result !== "All" && e.result !== result) return false;
      if (term && !`${e.summary} ${e.eventId} ${e.host} ${e.user} ${e.channel}`.toLowerCase().includes(term)) return false;
      // time range — sample timestamps all fall on 2026-12-20
      if (range === "Dec 20 AM" && !e.ts.includes("09:") && !e.ts.includes("10:") && !e.ts.includes("11:")) return false;
      if (range === "Dec 20 PM" && (e.ts.includes("09:") || e.ts.includes("10:") || e.ts.includes("11:"))) return false;
      if (range === "Last 4 hours" || range === "Last 24 hours") return true; // all sample rows are in-window
      return true;
    });
  }, [q, eventId, host, user, result, range]);

  const sel = "rounded-md border border-ink-600 bg-ink-900/70 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 outline-none focus:border-mint-400/60";

  return (
    <div>
      <PageHeader
        eyebrow="event explorer"
        title="Event Investigation"
        desc="Search and filter the sample Windows Event Log dataset. Select a row for field detail."
      >
        <SampleTag />
      </PageHeader>

      {/* Filter bar */}
      <Panel pad={false}>
        <div className="flex flex-wrap items-center gap-2 border-b border-ink-700/60 p-3">
          <div className="relative min-w-52 flex-1">
            <svg className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search summary, host, user, event ID…"
              aria-label="Search events"
              className="w-full rounded-md border border-ink-600 bg-ink-950/70 py-1.5 pl-8 pr-3 font-mono text-xs text-slate-200 placeholder-slate-600 outline-none focus:border-mint-400/60"
            />
          </div>
          <select value={eventId} onChange={(e) => setEventId(e.target.value)} className={sel} aria-label="Filter by event ID">
            <option value="All">Event ID: All</option>
            {[...new Set(SAMPLE_EVENTS.map((e) => e.eventId))].sort().map((id) => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
          <select value={host} onChange={(e) => setHost(e.target.value)} className={sel} aria-label="Filter by host">
            <option value="All">Host: All</option>
            {HOSTS.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
          <select value={user} onChange={(e) => setUser(e.target.value)} className={sel} aria-label="Filter by user">
            <option value="All">User: All</option>
            {USERS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
          <select value={result} onChange={(e) => setResult(e.target.value)} className={sel} aria-label="Filter by result">
            <option value="All">Result: All</option>
            {RESULTS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={range} onChange={(e) => setRange(e.target.value)} className={sel} aria-label="Filter by time range">
            {TIME_RANGES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="max-h-[28rem] overflow-y-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="sticky top-0 bg-ink-900">
              <tr className="border-b border-ink-700/70 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                <th className="px-4 py-2.5 font-medium">Timestamp</th>
                <th className="px-4 py-2.5 font-medium">Event ID</th>
                <th className="px-4 py-2.5 font-medium">Channel</th>
                <th className="px-4 py-2.5 font-medium">Host</th>
                <th className="px-4 py-2.5 font-medium">User</th>
                <th className="px-4 py-2.5 font-medium">Result</th>
                <th className="px-4 py-2.5 font-medium">Summary</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <Fragment key={e.id}>
                  <tr
                    onClick={() => setExpanded(expanded === e.id ? null : e.id)}
                    className="cursor-pointer border-b border-ink-800/60 transition-colors hover:bg-ink-800/40"
                  >
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[11px] text-slate-400">{e.ts}</td>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-mint-300">{e.eventId}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-400">{e.channel}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-slate-300">{e.host}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-300">{e.user}</td>
                    <td className="px-4 py-2.5">
                      <Badge tone={e.result === "Failure" || e.result === "Audit cleared" ? "High" : e.result === "Success" ? "Low" : "Info"}>{e.result}</Badge>
                    </td>
                    <td className="max-w-72 truncate px-4 py-2.5 text-xs text-slate-300">{e.summary}</td>
                  </tr>
                  {expanded === e.id && (
                    <tr key={`${e.id}-detail`} className="border-b border-ink-800/60 bg-ink-950/60">
                      <td colSpan={7} className="px-4 py-3">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">event detail</p>
                        <dl className="mt-2 grid gap-x-8 gap-y-1 font-mono text-[11px] sm:grid-cols-2 lg:grid-cols-4">
                          {Object.entries({ EventID: e.eventId, Channel: e.channel, Computer: e.host, User: e.user, Result: e.result, TimeCreated: e.ts, Source: "Microsoft-Windows-Security-Auditing", Dataset: "SAMPLE" }).map(([k, v]) => (
                            <div key={k} className="flex gap-3">
                              <dt className="w-24 shrink-0 text-slate-500">{k}</dt>
                              <dd className="truncate text-slate-300">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-500">No events match the current filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-ink-700/60 px-4 py-2.5 font-mono text-[11px] text-slate-500">
          <span>{filtered.length}/{SAMPLE_EVENTS.length} events</span>
        </div>
      </Panel>

      {/* Event ID reference */}
      <Panel title="Event ID Reference" subtitle="commonly investigated Windows Security events" className="mt-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_ID_REFERENCE.map((r) => (
            <div key={r.id} className="rounded-md border border-ink-700/60 bg-ink-950/40 p-3.5">
              <p className="font-mono text-sm font-semibold text-mint-300">{r.id}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-200">{r.meaning}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{r.relevance}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">{DATA_NOTICE}</p>
      </Panel>
    </div>
  );
}

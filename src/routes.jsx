// Central route + navigation registry for the SOC platform.

export const NAV = [
  { id: "overview", label: "SOC Overview", icon: "grid", path: "#overview" },
  { id: "operations", label: "Security Operations", icon: "shield", path: "#operations" },
  { id: "incidents", label: "Incident Queue", icon: "queue", path: "#incidents" },
  { id: "events", label: "Event Explorer", icon: "events", path: "#events" },
  { id: "detections", label: "Detection Engineering", icon: "detect", path: "#detections" },
  { id: "intel", label: "Threat Intelligence", icon: "intel", path: "#intel" },
  { id: "cases", label: "Investigation Cases", icon: "case", path: "#cases" },
  { id: "reports", label: "Analyst Reports", icon: "report", path: "#reports" },
  { id: "skills", label: "Technical Skills", icon: "skills", path: "#skills" },
  { id: "experience", label: "Experience & Education", icon: "brief", path: "#experience" },
  { id: "certifications", label: "Certifications & Training", icon: "cert", path: "#certifications" },
  { id: "recruiter", label: "Recruiter Center", icon: "user", path: "#recruiter" },
];

export const ICONS = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  shield: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z",
  queue: "M4 6h16M4 12h16M4 18h10",
  events: "M4 5h16v14H4zM4 10h16M9 5v14",
  detect: "M12 3a9 9 0 1 0 9 9M12 7v5l3 2",
  intel: "M3 12h4l2-6 4 12 2-6h6",
  case: "M4 6h16v12H4zM8 6V4h8v2M9 11h6M9 15h4",
  report: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  skills: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.1-2.1 2.6-3z",
  brief: "M4 6h16v12H4zM8 10h8M8 14h5",
  cert: "M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.7.9-5.5-4-3.9L9.5 8 12 3z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6",
};

export function NavIcon({ name, className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name] || ICONS.grid} />
    </svg>
  );
}

export function routeLabel(hash) {
  if (hash.startsWith("project/")) return "Project / Case Study";
  if (hash.startsWith("incident/")) return "Incident Queue / Investigation";
  const item = NAV.find((n) => n.id === hash);
  return item ? item.label : "SOC Platform";
}

import { useEffect, useState } from "react";
import { projects } from "./data/content";
import SocShell from "./components/soc/SocShell";
import Overview from "./pages/Overview";
import Operations from "./pages/Operations";
import IncidentQueue from "./pages/IncidentQueue";
import Investigation from "./pages/Investigation";
import EventExplorer from "./pages/EventExplorer";
import Detections from "./pages/Detections";
import ThreatIntel from "./pages/ThreatIntel";
import Cases from "./pages/Cases";
import Reports from "./pages/Reports";
import SkillsPage from "./pages/SkillsPage";
import ExperiencePage from "./pages/ExperiencePage";
import CertificationsPage from "./pages/CertificationsPage";
import Profile from "./pages/Profile";
import Recruiter from "./pages/Recruiter";
import ProjectDetail from "./components/ProjectDetail";
import CV from "./components/CV";
import ErrorBoundary from "./components/ErrorBoundary";

const PAGES = {
  overview: Overview,
  operations: Operations,
  incidents: IncidentQueue,
  events: EventExplorer,
  detections: Detections,
  intel: ThreatIntel,
  cases: Cases,
  reports: Reports,
  skills: SkillsPage,
  experience: ExperiencePage,
  certifications: CertificationsPage,
  recruiter: Recruiter,
  profile: Profile,
};

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-mint-400">404</p>
      <h1 className="mt-3 text-2xl font-bold text-white">Module not found</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-muted">
        This workspace module doesn't exist. Use the sidebar or press Ctrl+K to navigate.
      </p>
      <a href="#overview" className="mt-6 rounded-md bg-mint-400 px-6 py-2.5 text-sm font-semibold text-ink-950">
        Back to SOC Overview
      </a>
    </div>
  );
}

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash.replace(/^#/, "") || "overview");
  useEffect(() => {
    const onChange = () => setHash(window.location.hash.replace(/^#/, "") || "overview");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

// Legacy/removed routes that should land on the overview instead of 404.
const ROUTE_ALIASES = { siem: "overview", projects: "overview" };

function Platform() {
  const route = useHashRoute();

  // Detail routes
  if (route.startsWith("project/")) {
    const slug = route.slice(8);
    const project = projects.find((p) => p.slug === slug);
    if (!project) return <SocShell route="overview"><NotFound /></SocShell>;
    return (
      <SocShell route="overview">
        <ProjectDetail slug={slug} />
      </SocShell>
    );
  }

  if (route.startsWith("incident/")) {
    const caseId = route.slice(9);
    return (
      <SocShell route="incidents">
        <Investigation caseId={caseId} />
      </SocShell>
    );
  }

  const resolved = ROUTE_ALIASES[route] || route;
  const Page = PAGES[resolved];
  if (!Page) {
    return (
      <SocShell route={route}>
        <NotFound />
      </SocShell>
    );
  }

  return (
    <SocShell route={resolved}>
      <Page />
    </SocShell>
  );
}

export default function App() {
  // Printable CV route — separate from the platform router.
  if (new URLSearchParams(window.location.search).has("cv")) {
    return (
      <ErrorBoundary>
        <CV />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <Platform />
    </ErrorBoundary>
  );
}

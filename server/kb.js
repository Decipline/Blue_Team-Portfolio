// Retrieval knowledge base for Hemant's Portfolio Assistant.
// Every answerable fact lives here, derived from src/data/content.js —
// the same structured data that renders the website. The assistant may only
// answer from these entries; anything else gets an honest "not listed" reply.

import {
  profile,
  experience,
  skillCategories,
  projects,
  learningPath,
  certifications,
  tryhackmeProfile,
} from "../src/data/content.js";

export const knowledgeBase = [
  {
    id: "identity",
    keywords: ["who", "hemant", "about", "tell me", "introduce", "background", "candidate", "person"],
    answer:
      `${profile.name} is a ${profile.title} based in ${profile.location}. ` +
      `He holds a ${profile.education}. He is building practical SOC capabilities ` +
      `through hands-on security labs (Wazuh, Splunk, Windows Event Log analysis) ` +
      `and structured learning on TryHackMe, and is targeting SOC Analyst L1 and ` +
      `junior cybersecurity roles.`,
    links: [{ label: "View projects", href: "/#projects" }],
  },
  {
    id: "suitability",
    keywords: ["suitable", "fit", "soc analyst l1", "l1", "junior", "entry", "entry-level", "role", "hire", "candidate for"],
    answer:
      `Hemant is an early-career candidate actively developing SOC Analyst skills. ` +
      `Relevant strengths: hands-on SIEM labs (Wazuh, Splunk Enterprise), Windows ` +
      `Event Log analysis practice, alert triage training (TryHackMe SOC rooms), ` +
      `and real ISP network operations experience at Sajilo Net. He is best suited ` +
      `for L1 / junior roles where he can grow under guidance. He does not claim ` +
      `years of production SOC experience.`,
    links: [{ label: "See skills", href: "/#skills" }],
  },
  {
    id: "education",
    keywords: ["education", "degree", "qualified", "qualification", "university", "college", "graduate", "be.it", "engineering"],
    answer:
      `Hemant holds a Bachelor of Engineering in Information Technology (BE.IT) ` +
      `from Everest Engineering College, Pokhara University.`,
  },
  {
    id: "experience",
    keywords: ["experience", "job", "work", "employed", "sajilo", "engineer", "professional", "employment", "career"],
    answer:
      `Hemant works as an Assistant Network Engineer at Sajilo Net. Verified ` +
      `responsibilities include: network troubleshooting and fault isolation, ` +
      `ISP infrastructure support, GPON/EPON optical access networks, OLT/ONU ` +
      `management, VLAN configuration, network monitoring, and technical support ` +
      `with escalation handling. Employment dates are not publicly listed.`,
    links: [{ label: "View experience", href: "/#experience" }],
  },
  {
    id: "networking",
    keywords: ["network", "networking", "gpon", "epon", "olt", "onu", "vlan", "isp", "troubleshoot", "routing", "switch"],
    answer:
      `Hemant has professional networking experience at Sajilo Net covering ` +
      `ISP infrastructure, GPON/EPON networks, OLT/ONU management, VLAN ` +
      `configuration, network monitoring, and troubleshooting. He also has ` +
      `working experience with TCP/IP, DNS, HTTP/HTTPS and firewalls, reinforced ` +
      `by TryHackMe networking rooms (What Is Networking?, DNS in Detail, HTTP ` +
      `in Detail).`,
    links: [{ label: "See skills", href: "/#skills" }],
  },
  {
    id: "siem",
    keywords: ["siem", "splunk", "wazuh", "sentinel", "elastic", "log management"],
    answer:
      `Hemant works with two SIEM platforms at lab level: Wazuh and Splunk ` +
      `Enterprise. His labs cover deployment/configuration, log collection and ` +
      `analysis, security event monitoring, and investigation workflows. He does ` +
      `not yet claim production SOC deployment experience.`,
    links: [{ label: "See projects", href: "/#projects" }],
  },
  {
    id: "wazuh",
    keywords: ["wazuh"],
    answer:
      `Project 01 — Wazuh SIEM Lab (status: In Progress). Objective: deploy and ` +
      `configure Wazuh for security monitoring, log collection/analysis, and ` +
      `security event investigation. Implementation covers SIEM setup, agent/ ` +
      `endpoint log collection, and documented investigation notes in the ` +
      `SOC-Blue-Team repository.`,
    links: [{ label: "GitHub repo", href: profile.repo }],
  },
  {
    id: "splunk",
    keywords: ["splunk"],
    answer:
      `Project 02 — Splunk Enterprise Security Monitoring Lab (status: In ` +
      `Progress). Objective: run Splunk Enterprise with a Windows 10 VM, ` +
      `collect Windows Event Logs, and practice searching/analyzing security ` +
      `events and investigation exercises. Documentation lives in the ` +
      `SOC-Blue-Team repository.`,
    links: [{ label: "GitHub repo", href: profile.repo }],
  },
  {
    id: "eventlog",
    keywords: ["event log", "event id", "eventid", "windows event", "4688", "4625", "process", "authentication log", "sysmon"],
    answer:
      `Project 03 — Windows Event Log Analysis (status: In Progress). Focus ` +
      `areas: understanding Windows Event IDs, parent/child process ` +
      `relationships, process execution analysis (e.g., Event ID 4688), and ` +
      `authentication monitoring (e.g., Event ID 4625) to investigate ` +
      `suspicious activity.`,
    links: [{ label: "GitHub repo", href: profile.repo }],
  },
  {
    id: "skills",
    keywords: ["skill", "tools", "competenc", "strong", "technical", "know", "proficien", "stack"],
    answer:
      `Key skills: SIEM — Splunk Enterprise, Wazuh (lab level). Security ` +
      `Monitoring — Log Analysis, Alert Investigation, Threat Detection. ` +
      `Windows Security — Event Logs, Event IDs, Process Monitoring. ` +
      `Networking — TCP/IP, DNS, HTTP/HTTPS, VLANs, Firewalls. Infrastructure — ` +
      `GPON/EPON, OLT/ONU, ISP networks. Tools — VirtualBox, Windows 10, ` +
      `Linux, GitHub, PuTTY, SSH. Proficiency is indicated qualitatively, not ` +
      `as percentages.`,
    links: [{ label: "See skills", href: "/#skills" }],
  },
  {
    id: "projects",
    keywords: ["project", "lab", "labs", "portfolio", "github", "repository", "repo", "code", "status", "documentation", "docs", "write-up", "writeup", "detail", "case study"],
    answer:
      `Hemant has three hands-on labs, all currently In Progress: (1) Wazuh ` +
      `SIEM Lab, (2) Splunk Enterprise Security Monitoring Lab with a Windows ` +
      `10 VM, and (3) Windows Event Log Analysis. Each has a detailed case ` +
      `study on the portfolio (objective, environment, workflow, methodology) ` +
      `and documentation in the SOC-Blue-Team GitHub repository. No project ` +
      `claims completed results or fabricated metrics.`,
    links: [{ label: "GitHub repo", href: profile.repo }],
  },
  {
    id: "github",
    keywords: ["github", "git", "decipline", "commit", "source code", "repository"],
    answer:
      `Hemant's GitHub profile is github.com/Decipline. The SOC-Blue-Team ` +
      `repository contains documentation and lab write-ups for the Wazuh, ` +
      `Splunk, and Windows Event Log projects.`,
    links: [{ label: "GitHub profile", href: profile.github }, { label: "SOC-Blue-Team repo", href: profile.repo }],
  },
  {
    id: "training",
    keywords: ["tryhackme", "training", "course", "certification", "certificate", "learning", "room", "thm", "study", "progress"],
    answer:
      `Hemant is actively learning on TryHackMe (profile: tryhackme.com/p/` +
      `hemantjungkhadka). Completed rooms include SOC Role in Blue Team, ` +
      `Junior Analyst Intro, Security Analyst Intro, SOC L1 Alert Reporting ` +
      `and Triage, Tinsel Triage, Putting It All Together, DNS in Detail, ` +
      `HTTP in Detail, What Is Networking?, Offensive Security Intro, and ` +
      `Careers in Cyber. These are room completions, not professional ` +
      `certifications. Two certifications (AI SOC Analyst, Incident Response) ` +
      `are in progress.`,
    links: [{ label: "TryHackMe profile", href: tryhackmeProfile }],
  },
  {
    id: "certifications",
    keywords: ["certified", "certification", "certifications", "credential", "accredited"],
    answer:
      `Hemant does not yet hold professional certifications. Two are in ` +
      `progress: AI SOC Analyst and Incident Response. His verified learning ` +
      `achievements are TryHackMe room completions focused on SOC fundamentals.`,
    links: [{ label: "Certifications section", href: "/#certifications" }],
  },
  {
    id: "soc",
    keywords: ["soc", "blue team", "blueteam", "alert", "triage", "incident", "threat", "detection", "monitoring", "siem analyst", "soc analyst"],
    answer:
      `Hemant is focused on Security Operations Center work: security ` +
      `monitoring, alert investigation, log analysis, threat detection, and ` +
      `incident response fundamentals. His practical exposure comes from ` +
      `self-directed SIEM labs and TryHackMe SOC/Blue Team rooms; he is ` +
      `building toward an L1 SOC Analyst role.`,
    links: [{ label: "See projects", href: "/#projects" }],
  },
  {
    id: "cv",
    keywords: ["cv", "resume", "curriculum", "download", "pdf"],
    answer:
      `A downloadable CV is available from the portfolio — it can be opened ` +
      `and saved as PDF from the CV page, or downloaded via the Download CV ` +
      `button in the hero and contact sections.`,
    links: [{ label: "Open CV", href: "/?cv=1" }],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "reach", "linkedin", "hire", "opportunity", "connect", "message", "phone"],
    answer:
      `Hemant can be reached professionally via LinkedIn at ` +
      `linkedin.com/in/hemantkhadka, through the contact form on the ` +
      `portfolio site, or via his GitHub profile (github.com/Decipline). ` +
      `Direct email is not publicly listed on the portfolio.`,
    links: [
      { label: "LinkedIn profile", href: profile.linkedin },
      { label: "Contact form", href: "/#contact" },
      { label: "GitHub profile", href: profile.github },
    ],
  },
];

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "do", "does", "did", "what",
  "which", "who", "whom", "his", "he", "him", "her", "she", "they", "them",
  "me", "my", "i", "you", "your", "to", "of", "in", "on", "for", "and", "or",
  "with", "about", "tell", "show", "give", "get", "can", "could", "would",
  "should", "please", "any", "some", "there", "this", "that", "it", "its",
  "at", "by", "from", "as", "be", "been", "has", "have", "had", "not",
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));
}

// Score each KB entry against the query; return ranked matches.
export function retrieve(query, limit = 3) {
  const terms = tokenize(query);
  if (!terms.length) return [];
  const scored = knowledgeBase.map((entry) => {
    const haystack = `${entry.id} ${entry.keywords.join(" ")} ${entry.answer}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (entry.keywords.includes(t)) score += 4;
      else if (haystack.includes(t)) score += 1;
    }
    return { entry, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.entry);
}

export function buildFallbackAnswer(matches) {
  if (!matches.length) {
    return {
      reply:
        "I don't have verified information about that in Hemant's portfolio data. " +
        "I can answer questions about his education, experience, skills, projects, " +
        "training, and how to contact him — try one of the suggested questions.",
      links: [],
    };
  }
  const top = matches[0];
  const links = [...new Map(matches.flatMap((m) => m.links || []).map((l) => [l.href, l])).values()];
  return { reply: top.answer, links };
}

export { profile, projects, experience, skillCategories, learningPath, certifications };

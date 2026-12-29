// Single source of truth for portfolio content.
// Imported by both the React frontend and the Node assistant backend (server/kb.js).

export const profile = {
  name: "Hemant Khadka",
  firstName: "Hemant",
  title: "SOC Analyst | Blue Team Security | Cybersecurity",
  location: "Kathmandu, Nepal",
  education: "Bachelor of Engineering in Information Technology (BE.IT) — Everest Engineering College, Pokhara University",
  tagline:
    "Building practical security operations capabilities through security monitoring, threat analysis, log investigation and network security.",
  github: "https://github.com/Decipline",
  repo: "https://github.com/Decipline/SOC-Blue-Team",
  tryhackme: "https://tryhackme.com/p/hemantjungkhadka",
  linkedin: "https://www.linkedin.com/in/hemantkhadka/", // central config — update here to change site-wide
  email: "", // not publicly listed on the site — assistant will say so
  cvPath: "/?cv=1",
};

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Learning", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    role: "Assistant Network Engineer",
    company: "Sajilo Net",
    type: "Professional Experience",
    responsibilities: [
      "Network troubleshooting and fault isolation",
      "Support for ISP infrastructure operations",
      "GPON/EPON optical access network work",
      "OLT and ONU management",
      "VLAN configuration",
      "Network monitoring",
      "Technical support and escalation handling",
    ],
    note: "Employment dates are not publicly listed on this portfolio.",
  },
];

// level is a qualitative, honest indicator — not a percentage.
export const skillCategories = [
  {
    name: "SIEM",
    icon: "siem",
    items: [
      { name: "Splunk Enterprise", level: "Lab experience" },
      { name: "Wazuh", level: "Lab experience" },
    ],
  },
  {
    name: "Security Monitoring",
    icon: "monitor",
    items: [
      { name: "Log Analysis", level: "Developing" },
      { name: "Alert Investigation", level: "Developing" },
      { name: "Threat Detection", level: "Foundational" },
    ],
  },
  {
    name: "Windows Security",
    icon: "windows",
    items: [
      { name: "Windows Event Logs", level: "Lab experience" },
      { name: "Windows Event IDs", level: "Lab experience" },
      { name: "Process Monitoring", level: "Foundational" },
    ],
  },
  {
    name: "Networking",
    icon: "network",
    items: [
      { name: "TCP/IP", level: "Working Experience" },
      { name: "DNS", level: "Working Experience" },
      { name: "HTTP/HTTPS", level: "Working Experience" },
      { name: "VLANs", level: "Professional experience" },
      { name: "Firewalls", level: "Foundational" },
      { name: "Network Troubleshooting", level: "Professional experience" },
    ],
  },
  {
    name: "Operating Systems",
    icon: "os",
    items: [
      { name: "Windows 10", level: "Working Experience" },
      { name: "Linux", level: "Working Experience" },
      { name: "Ubuntu Server", level: "Lab experience" },
      { name: "Kali Linux", level: "Lab experience" },
    ],
  },
  {
    name: "Infrastructure",
    icon: "infra",
    items: [
      { name: "GPON/EPON", level: "Professional experience" },
      { name: "OLT/ONU Management", level: "Professional experience" },
      { name: "ISP Infrastructure", level: "Professional experience" },
    ],
  },
  {
    name: "Technical Tools",
    icon: "tools",
    items: [
      { name: "VirtualBox", level: "Lab experience" },
      { name: "GitHub", level: "Working Experience" },
      { name: "PuTTY", level: "Working Experience" },
      { name: "SSH", level: "Working Experience" },
      { name: "Metasploit", level: "Lab experience" },
    ],
  },
];

export const projects = [
  {
    id: "01",
    slug: "wazuh-siem-lab",
    title: "Wazuh SIEM Lab",
    status: "In Progress",
    category: "SIEM",
    objective:
      "Deploy and configure the Wazuh SIEM platform to collect, analyze, and investigate security events across monitored endpoints.",
    environment: [
      "Wazuh manager and indexer",
      "Ubuntu Server lab host",
      "VirtualBox virtual machines",
      "Windows 10 monitored endpoint",
      "Kali Linux lab VM",
      "Lab network (isolated)",
    ],
    workflow: [
      "Install and configure the Wazuh manager stack",
      "Deploy and enroll the Wazuh agent on the endpoint",
      "Verify log collection and event flow",
      "Review security alerts and event data in the dashboard",
      "Document setup steps and findings in the repository",
    ],
    methodology:
      "Follow the documented Wazuh quickstart and lab guides, then validate each stage by confirming agent connectivity and event ingestion before moving to analysis.",
    screenshotsNote:
      "Screenshots and dashboard captures will be added to the repository as the lab documentation is completed. None are claimed yet.",
    lessons: [],
    implementation: [
      "SIEM deployment and configuration",
      "Security monitoring setup",
      "Log collection and analysis",
      "Security event investigation",
      "Documentation and implementation write-ups",
    ],
    technologies: ["Wazuh", "SIEM", "Log Analysis", "VirtualBox"],
    documentation: "Setup steps and findings are documented in the repository.",
    github: "https://github.com/Decipline/SOC-Blue-Team",
    image: "wazuh",
  },
  {
    id: "02",
    slug: "splunk-security-monitoring-lab",
    title: "Splunk Enterprise Security Monitoring Lab",
    status: "In Progress",
    category: "SIEM",
    objective:
      "Build a Splunk Enterprise lab with a Windows 10 VM to collect Windows Event Logs and practice searching, analyzing, and investigating security events.",
    environment: [
      "Splunk Enterprise instance",
      "Ubuntu Server lab host",
      "Windows 10 virtual machine (forwarder)",
      "Universal Forwarder for log collection",
      "Kali Linux lab VM",
      "Lab network (isolated)",
    ],
    workflow: [
      "Deploy Splunk Enterprise in the lab environment",
      "Install the Universal Forwarder on the Windows 10 VM",
      "Configure inputs to collect Windows Event Logs",
      "Verify data ingestion into Splunk indexes",
      "Run SPL searches to analyze and investigate security events",
      "Document configuration and search notes in the repository",
    ],
    methodology:
      "Configure forwarder inputs for the relevant Windows security channels, confirm events arrive in Splunk, then practice SPL queries for common investigation scenarios.",
    screenshotsNote:
      "Screenshots of searches and dashboards will be added to the repository as documentation is completed. None are claimed yet.",
    lessons: [],
    implementation: [
      "Splunk Enterprise environment setup",
      "Windows 10 virtual machine integration",
      "Windows Event Log collection",
      "Searching and analyzing security events",
      "Detection and investigation exercises",
    ],
    technologies: ["Splunk Enterprise", "Windows Event Logs", "SIEM", "VirtualBox"],
    documentation: "Lab configuration and notes are documented in the repository.",
    github: "https://github.com/Decipline/SOC-Blue-Team",
    image: "splunk",
  },
  {
    id: "03",
    slug: "windows-event-log-analysis",
    title: "Windows Event Log Analysis",
    status: "In Progress",
    category: "Detection",
    objective:
      "Develop practical skill in Windows security telemetry — Event IDs, parent/child process relationships, process execution analysis, and authentication monitoring.",
    environment: [
      "Windows 10 virtual machine",
      "Windows Event Viewer / Security log",
      "Lab-generated activity for analysis",
    ],
    workflow: [
      "Study commonly investigated Windows Event IDs",
      "Generate sample process execution and authentication events",
      "Correlate parent and child process relationships",
      "Identify indicators of suspicious activity",
      "Document analysis notes in the repository",
    ],
    methodology:
      "Use controlled lab activity to produce known-good telemetry first, then practice distinguishing expected behavior from suspicious patterns.",
    screenshotsNote:
      "Event log excerpts and annotated findings will be added to the repository as analysis notes are completed. None are claimed yet.",
    lessons: [],
    implementation: [
      "Understanding Windows Event IDs",
      "Parent and child process relationships",
      "Process execution analysis",
      "Authentication monitoring",
      "Investigating suspicious activity",
    ],
    technologies: ["Windows Security", "Event Logs", "Process Monitoring", "Blue Team"],
    documentation: "Analysis notes are documented in the repository.",
    github: "https://github.com/Decipline/SOC-Blue-Team",
    image: "eventlog",
  },
];

// Career timeline — verified sequence only; no dates are published.
export const timeline = [
  {
    title: "BE.IT — Information Technology",
    org: "Everest Engineering College, Pokhara University",
    detail: "Bachelor of Engineering in Information Technology.",
  },
  {
    title: "Assistant Network Engineer",
    org: "Sajilo Net",
    detail:
      "ISP infrastructure work: GPON/EPON networks, OLT/ONU management, VLAN configuration, network monitoring, troubleshooting, and escalation handling.",
  },
  {
    title: "Cybersecurity Development",
    org: "Self-directed",
    detail:
      "Building SOC capabilities through hands-on labs and structured learning.",
  },
  {
    title: "Wazuh SIEM Lab",
    org: "Personal lab",
    detail: "SIEM deployment, log collection, security monitoring, and event investigation. Status: in progress.",
  },
  {
    title: "Splunk Enterprise Security Monitoring Lab",
    org: "Personal lab",
    detail: "Splunk + Windows 10 VM, Windows Event Log collection, SPL searching and investigation. Status: in progress.",
  },
  {
    title: "TryHackMe Learning",
    org: "tryhackme.com/p/hemantjungkhadka",
    detail:
      "SOC/Blue Team, networking, and security careers rooms — learning achievements, not certifications.",
  },
];

// Ordered learning path — TryHackMe room completions, not certifications.
export const learningPath = [
  {
    phase: "Foundations",
    items: [
      "What Is Networking?",
      "DNS in Detail",
      "HTTP in Detail",
      "Careers in Cyber",
      "Offensive Security Intro",
    ],
  },
  {
    phase: "SOC & Blue Team",
    items: [
      "SOC Role in Blue Team",
      "Junior Analyst Intro",
      "Security Analyst Intro",
      "SOC L1 Alert Reporting and Triage",
      "Tinsel Triage",
      "Putting It All Together",
    ],
  },
];

export const tryhackmeProfile = "https://tryhackme.com/p/hemantjungkhadka";

export const certifications = [
  {
    name: "AI SOC Analyst",
    issuer: "Certification in progress",
    type: "In Progress",
    description:
      "Working toward AI-assisted SOC analyst training covering alert triage and investigation workflows.",
  },
  {
    name: "Incident Response",
    issuer: "Certification in progress",
    type: "In Progress",
    description:
      "Building foundational incident response knowledge to complement monitoring and detection skills.",
  },
];

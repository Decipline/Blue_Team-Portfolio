// SOC platform data — everything here is either real portfolio content or
// clearly labeled SAMPLE / TRAINING data. Nothing simulates live operations.

export const DATA_NOTICE = "Sample/lab data only — no live telemetry.";

// ---------------------------------------------------------------------------
// SAMPLE EVENT DATASET — Windows Event Log style records for the Event Explorer
// and SIEM workspace. GENERATED FOR TRAINING — not captured from a real SOC.
// ---------------------------------------------------------------------------
export const SAMPLE_EVENTS = [
  { id: "evt-001", ts: "2026-12-20 09:14:22", eventId: 4624, channel: "Security", host: "WS-TRAIN-01", user: "trainer", result: "Success", summary: "An account was successfully logged on.", source: "Sample" },
  { id: "evt-002", ts: "2026-12-20 09:31:07", eventId: 4688, channel: "Security", host: "WS-TRAIN-01", user: "trainer", result: "Info", summary: "A new process has been created: powershell.exe (parent: explorer.exe).", source: "Sample" },
  { id: "evt-003", ts: "2026-12-20 09:31:09", eventId: 4688, channel: "Security", host: "WS-TRAIN-01", user: "trainer", result: "Info", summary: "A new process has been created: cmd.exe (parent: powershell.exe).", source: "Sample" },
  { id: "evt-004", ts: "2026-12-20 09:47:51", eventId: 4625, channel: "Security", host: "WS-TRAIN-01", user: "admin", result: "Failure", summary: "An account failed to log on (bad password).", source: "Sample" },
  { id: "evt-005", ts: "2026-12-20 09:48:03", eventId: 4625, channel: "Security", host: "WS-TRAIN-01", user: "admin", result: "Failure", summary: "An account failed to log on (bad password).", source: "Sample" },
  { id: "evt-006", ts: "2026-12-20 09:48:19", eventId: 4625, channel: "Security", host: "WS-TRAIN-01", user: "admin", result: "Failure", summary: "An account failed to log on (unknown user).", source: "Sample" },
  { id: "evt-007", ts: "2026-12-20 10:02:44", eventId: 7045, channel: "System", host: "WS-TRAIN-01", user: "SYSTEM", result: "Info", summary: "A service was installed in the system: 'TrainingSvc'.", source: "Sample" },
  { id: "evt-008", ts: "2026-12-20 10:15:30", eventId: 4688, channel: "Security", host: "WS-TRAIN-01", user: "trainer", result: "Info", summary: "A new process has been created: net.exe (parent: cmd.exe).", source: "Sample" },
  { id: "evt-009", ts: "2026-12-20 10:22:11", eventId: 1102, channel: "Security", host: "WS-TRAIN-01", user: "trainer", result: "Audit cleared", summary: "The audit log was cleared.", source: "Sample" },
  { id: "evt-010", ts: "2026-12-20 11:05:58", eventId: 4624, channel: "Security", host: "WS-TRAIN-01", user: "admin", result: "Success", summary: "An account was successfully logged on (type 10, remote interactive).", source: "Sample" },
  { id: "evt-011", ts: "2026-12-20 11:40:17", eventId: 4688, channel: "Security", host: "WS-TRAIN-02", user: "svc-backup", result: "Info", summary: "A new process has been created: robocopy.exe (parent: svchost.exe).", source: "Sample" },
  { id: "evt-012", ts: "2026-12-20 13:12:03", eventId: 4663, channel: "Security", host: "WS-TRAIN-02", user: "svc-backup", result: "Info", summary: "An attempt was made to access an object (file share).", source: "Sample" },
];

export const EVENT_ID_REFERENCE = [
  { id: 4624, meaning: "Successful logon", relevance: "Baseline authentication activity; note logon type (2 interactive, 10 remote)." },
  { id: 4625, meaning: "Failed logon", relevance: "Brute-force / password-spraying indicator when repeated." },
  { id: 4688, meaning: "Process creation", relevance: "Core telemetry for command-line and parent/child analysis." },
  { id: 7045, meaning: "Service installed", relevance: "Persistence mechanism — review new services." },
  { id: 1102, meaning: "Audit log cleared", relevance: "Anti-forensics indicator; should be rare and investigated." },
  { id: 4663, meaning: "Object access", relevance: "File/share access auditing when enabled." },
];

// ---------------------------------------------------------------------------
// INCIDENT QUEUE — TRAINING SCENARIOS built from the sample dataset above.
// These are documented lab exercises, NOT real incidents.
// ---------------------------------------------------------------------------
export const INCIDENTS = [
  {
    caseId: "TRN-001",
    title: "PowerShell child-process chain",
    severity: "Medium",
    status: "Documented",
    source: "Windows Event Log analysis (lab)",
    host: "WS-TRAIN-01",
    analyst: "Hemant Khadka",
    updated: "2026-12-21",
    summary:
      "Training scenario: a powershell.exe → cmd.exe → net.exe process chain was observed in the lab event dataset. Reviewed parent/child relationships and command context.",
    mitre: ["TA0002 Execution", "TA0005 Defense Evasion"],
    evidenceEventIds: ["evt-002", "evt-003", "evt-008"],
    notes: [
      "Process tree review showed cmd.exe spawned by powershell.exe, which is atypical for the lab user's documented activity.",
      "net.exe usage flagged for command-line review in a production context.",
      "Conclusion: documented as a training exercise; methodology mirrors real triage flow.",
    ],
    classification: "Training scenario — no malicious payload confirmed",
    escalation: "In a production SOC this pattern would be escalated for command-line review and host isolation assessment.",
  },
  {
    caseId: "TRN-002",
    title: "Failed authentication burst",
    severity: "Low",
    status: "Documented",
    source: "Windows Event Log analysis (lab)",
    host: "WS-TRAIN-01",
    analyst: "Hemant Khadka",
    updated: "2026-12-21",
    summary:
      "Training scenario: three consecutive 4625 failed logons for account 'admin' within ~16 seconds, followed by a successful logon (4624).",
    mitre: ["TA0006 Credential Access"],
    evidenceEventIds: ["evt-004", "evt-005", "evt-006", "evt-010"],
    notes: [
      "Pattern consistent with password guessing; single success afterwards reviewed for legitimacy.",
      "No corroborating lateral-movement events in the sample set.",
      "Conclusion: documented as a training exercise for authentication monitoring.",
    ],
    classification: "Training scenario — likely mistyped credentials",
    escalation: "Production handling: verify source IP, check for follow-on success, consider account lockout policy review.",
  },
  {
    caseId: "TRN-003",
    title: "New service installation + log clear",
    severity: "High",
    status: "Open — analysis in progress",
    source: "Windows Event Log analysis (lab)",
    host: "WS-TRAIN-01",
    analyst: "Hemant Khadka",
    updated: "2026-12-22",
    summary:
      "Training scenario: Event 7045 recorded installation of service 'TrainingSvc', later followed by Event 1102 (audit log cleared) in the sample dataset.",
    mitre: ["TA0003 Persistence", "TA0005 Defense Evasion"],
    evidenceEventIds: ["evt-007", "evt-009"],
    notes: [
      "7045 service-install events are a classic persistence check item.",
      "1102 audit-clear is a high-signal anti-forensics event and was prioritized.",
      "Investigation ongoing: correlating service binary path and installer parent process.",
    ],
    classification: "Training scenario — under investigation",
    escalation: "Production handling: treat audit-log clears as high severity; preserve host for forensic review.",
  },
];

// ---------------------------------------------------------------------------
// DETECTION ENGINEERING — clearly separated: TESTED vs PROPOSED.
// None are claimed as deployed/production-tested unless documented.
// ---------------------------------------------------------------------------
export const DETECTIONS = [
  {
    name: "PowerShell spawned by Office or script host",
    type: "SPL example",
    status: "Proposed example",
    logic: "index=wineventlog EventCode=4688 New_Process_Name=*powershell* | stats count by Parent_Process_Name",
    mitre: "TA0002",
    fp: "Legitimate admin scripts and management tools also spawn PowerShell — tune with parent/child allowlists.",
  },
  {
    name: "Failed logon burst",
    type: "SPL example",
    status: "Proposed example",
    logic: "index=wineventlog EventCode=4625 | bin _time span=5m | stats count by TargetUserName src_ip | where count > 5",
    mitre: "TA0006",
    fp: "Fat-fingered passwords and service account rotations can trip thresholds — baseline per account.",
  },
  {
    name: "Audit log cleared",
    type: "Event ID watch",
    status: "Proposed example",
    logic: "EventCode=1102 — alert on ANY occurrence outside scheduled maintenance windows.",
    mitre: "TA0005",
    fp: "Rare legitimate uses exist (GPO log-clearing policies) — whitelist maintenance accounts.",
  },
  {
    name: "New service installed",
    type: "Event ID watch",
    status: "Proposed example",
    logic: "EventCode=7045 — review ServiceName and ImagePath for unsigned/unexpected binaries.",
    mitre: "TA0003",
    fp: "Software installers legitimately create services — correlate with install activity.",
  },
  {
    name: "Encoded PowerShell command",
    type: "Sysmon reference",
    status: "Reference only — Sysmon not yet deployed in labs",
    logic: "Sysmon Event ID 1 — CommandLine contains '-enc' or 'FromBase64String'.",
    mitre: "TA0005",
    fp: "Some legitimate tools encode commands — review context and signer.",
  },
  {
    name: "Windows Event Log collection coverage",
    type: "Lab configuration",
    status: "Documented in lab",
    logic: "Splunk Universal Forwarder inputs on Win10 VM collecting Security/System channels — documented in SOC-Blue-Team repo.",
    mitre: "—",
    fp: "N/A — this is a data-source coverage note, not a detection.",
  },
];

// ---------------------------------------------------------------------------
// ANALYST REPORTS — honest lab-status documents, not incident reports.
// ---------------------------------------------------------------------------
export const REPORTS = [
  {
    id: "RPT-001",
    title: "Wazuh SIEM Lab — Setup & Status Report",
    date: "2026-12",
    status: "Ongoing",
    summary: "Wazuh manager/agent lab — deployment, enrollment, log verification, alert review.",
    sections: ["Environment", "Deployment steps", "Agent enrollment", "Event verification", "Open items"],
  },
  {
    id: "RPT-002",
    title: "Splunk Security Monitoring Lab — Configuration Notes",
    date: "2026-12",
    status: "Ongoing",
    summary: "Splunk lab config — forwarder, WinEventLog inputs, index verification, starter SPL.",
    sections: ["Environment", "Forwarder configuration", "Input stanzas", "SPL query library", "Open items"],
  },
  {
    id: "RPT-003",
    title: "Windows Event Log Analysis — Methodology Notes",
    date: "2026-12",
    status: "Ongoing",
    summary: "Event ID triage, process correlation, auth monitoring (4624/4625) — applied to TRN-001/002/003.",
    sections: ["Event ID reference", "Process correlation", "Auth monitoring", "Case walkthroughs"],
  },
  {
    id: "RPT-004",
    title: "Sysmon Deployment & Telemetry Notes",
    date: "2026-12",
    status: "Ongoing",
    summary: "Sysmon config notes — install plan, recommended Event IDs (1/3/7), lab deployment log.",
    sections: ["Install plan", "Config XML", "Event ID coverage", "Lab deployment log"],
  },
];

// ---------------------------------------------------------------------------
// THREAT INTELLIGENCE — framework references only. No fabricated IOCs.
// ---------------------------------------------------------------------------
export const INTEL_FRAMEWORK = [
  { tactic: "TA0001 Initial Access", labs: "Auth monitoring practice (4624/4625)", status: "Learning" },
  { tactic: "TA0002 Execution", labs: "Process creation review (4688), PowerShell chains", status: "Learning" },
  { tactic: "TA0003 Persistence", labs: "Service install review (7045)", status: "Learning" },
  { tactic: "TA0005 Defense Evasion", labs: "Log-clear awareness (1102), encoded command concepts", status: "Learning" },
  { tactic: "TA0006 Credential Access", labs: "Failed-logon burst analysis", status: "Learning" },
  { tactic: "TA0043 Reconnaissance", labs: "Introductory coverage via TryHackMe", status: "Planned" },
];

export const INTEL_SOURCES = [
  { name: "MITRE ATT&CK", url: "https://attack.mitre.org/", note: "Framework reference used to map lab findings to tactics." },
  { name: "TryHackMe SOC paths", url: "https://tryhackme.com/p/hemantjungkhadka", note: "Structured rooms on alert triage and Blue Team operations." },
  { name: "Windows Security Audit Documentation", url: "https://learn.microsoft.com/windows/security/threat-protection/auditing/", note: "Primary reference for Event ID meanings." },
];

// SIEM workspace — SPL examples and Wazuh notes (documentation, not live queries)
export const SPL_EXAMPLES = [
  {
    title: "Failed logons by user",
    query: 'index=wineventlog sourcetype=WinEventLog:Security EventCode=4625 | stats count by TargetUserName, src_ip | sort -count',
    explains: "Counts failed logons grouped by account and source — the basis of brute-force detection.",
  },
  {
    title: "Process creation with command line",
    query: 'index=wineventlog EventCode=4688 | table _time, Computer, New_Process_Name, Parent_Process_Name, CommandLine | sort -_time',
    explains: "Lists process creations with parents — used for the TRN-001 chain review.",
  },
  {
    title: "Service installs",
    query: 'index=wineventlog EventCode=7045 | table _time, Computer, ServiceName, ImagePath',
    explains: "Surfaces newly installed services — persistence check.",
  },
];

export const WAZUH_NOTES = [
  { area: "Manager", note: "Single-node lab manager on VirtualBox; dashboard for alerts, agents, and integrity monitoring." },
  { area: "Agent", note: "Wazuh agent enrolled on Windows 10 endpoint; logcollector reading Security/System channels." },
  { area: "Rules", note: "Default ruleset active; custom rule tuning is a planned next step — none claimed yet." },
  { area: "Docs", note: "Setup and verification steps documented in the SOC-Blue-Team repository." },
];

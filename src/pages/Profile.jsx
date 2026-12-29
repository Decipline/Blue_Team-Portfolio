import { profile, experience } from "../data/content";
import { SocialLinks } from "../components/SocialLinks";
import { Panel, PageHeader } from "../components/soc/ui";

export default function Profile() {
  const job = experience[0];

  return (
    <div>
      <PageHeader eyebrow="analyst profile" title="Analyst Profile" desc="Verified professional identity and public links." />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-2xl border border-mint-400/40 bg-mint-400/10 font-display text-2xl font-extrabold text-mint-300">
              HK
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-white">{profile.name}</h2>
            <p className="mt-1 text-sm text-mint-300">SOC Analyst · Blue Team · Cybersecurity</p>
            <p className="mt-1 font-mono text-[11px] text-slate-500">{profile.location}</p>
            <div className="mt-5 w-full">
              <SocialLinks className="justify-center" />
            </div>
          </div>
        </Panel>

        <div className="space-y-4 lg:col-span-2">
          <Panel title="Summary">
            <p className="text-sm leading-relaxed text-slate-300">{profile.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              BE.IT graduate and Assistant Network Engineer at {job.company}, building
              SOC capabilities through hands-on SIEM labs (Wazuh, Splunk), Windows Event
              Log analysis, and structured Blue Team learning on TryHackMe.
            </p>
          </Panel>

          <div className="grid gap-4 sm:grid-cols-2">
            <Panel title="Role">
              <p className="text-sm font-semibold text-white">{profile.title}</p>
              <p className="mt-1 text-xs text-slate-500">target: SOC Analyst L1 / junior cybersecurity</p>
            </Panel>
            <Panel title="Education">
              <p className="text-sm font-semibold text-white">BE.IT</p>
              <p className="mt-1 text-xs text-slate-500">Everest Engineering College, Pokhara University</p>
            </Panel>
            <Panel title="Experience">
              <p className="text-sm font-semibold text-white">{job.role}</p>
              <p className="mt-1 text-xs text-slate-500">{job.company} — ISP infrastructure, GPON/EPON, VLANs, monitoring</p>
            </Panel>
            <Panel title="Public Profiles">
              <ul className="space-y-1.5 font-mono text-[11px]">
                <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-mint-300 hover:text-mint-200">linkedin.com/in/hemantkhadka ↗</a></li>
                <li><a href={profile.github} target="_blank" rel="noreferrer" className="text-mint-300 hover:text-mint-200">github.com/Decipline ↗</a></li>
                <li><a href={profile.tryhackme} target="_blank" rel="noreferrer" className="text-mint-300 hover:text-mint-200">tryhackme.com/p/hemantjungkhadka ↗</a></li>
              </ul>
            </Panel>
          </div>

          <Panel title="Quick Actions">
            <div className="flex flex-wrap gap-3">
              <a href={profile.cvPath} target="_blank" rel="noreferrer" className="rounded-md bg-mint-400 px-5 py-2.5 text-sm font-semibold text-ink-950 hover:bg-mint-300">
                Download CV
              </a>
              <a href="#recruiter" className="rounded-md border border-ink-600 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-mint-400/50 hover:text-mint-300">
                Recruiter Center
              </a>
              <a href={profile.repo} target="_blank" rel="noreferrer" className="rounded-md border border-ink-600 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-cyber-400/50 hover:text-cyber-300">
                GitHub Repository
              </a>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

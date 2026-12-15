import React from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Lock,
  ScanFace,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import { ProjectVisualType } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectVisualType;
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, compact = false }) => {
  const heightClass = compact ? 'h-56 sm:h-60' : 'h-64 sm:h-80';

  if (type === 'ai-cfo') {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0E12]`}
      >
        <img
          src="/assets/ai-cfo-ui.jpg"
          alt="Autonomous AI CFO Financial Operations Interface"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-md">
            <Workflow className="h-3 w-3 text-accent" />
            16-Node N8N · OpenAI o3 Apex
          </span>
          <span className="rounded-full border border-accent/35 bg-accent/15 px-2.5 py-1 font-mono text-[10px] text-accent backdrop-blur-md">
            6 Specialist Agents
          </span>
        </div>
      </div>
    );
  }

  if (type === 'placement-ai') {
    return (
      <div
        className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#131318] via-[#0E0E12] to-[#0B0B0E] p-4 sm:p-5`}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />

        {/* Top API Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-ink-primary">pb.tuf.edu.pk/api/v1</span>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-accent">
            FASTAPI · LIVE
          </span>
        </div>

        {/* Dual Microservice Cards */}
        <div className="my-auto grid grid-cols-2 gap-3 py-3">
          <div className="rounded-xl border border-white/[0.08] bg-black/40 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
              <Cpu className="h-3.5 w-3.5 text-accent" />
              About-Me LLM
            </div>
            <p className="mt-2 font-mono text-[10px] text-ink-secondary">
              Groq qwen3.8-27b
            </p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              Ollama Fallback
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-black/40 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
              <ScanFace className="h-3.5 w-3.5 text-accent" />
              Photo Validator
            </div>
            <p className="mt-2 font-mono text-[10px] text-ink-secondary">
              MediaPipe + OpenCV
            </p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              9-Point + u2net
            </div>
          </div>
        </div>

        {/* Bottom Check Badges */}
        <div className="flex flex-wrap gap-1.5">
          {['3D Pose ✓', 'Blur/Light ✓', '6 Career Tracks', 'Laravel 12'].map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'nexashield') {
    return (
      <div
        className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#13151A] p-4 sm:p-5`}
      >
        <div className="pointer-events-none absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-accent/15 blur-3xl" />

        {/* Browser Chrome Top */}
        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#1B1E25] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="flex items-center gap-1.5 rounded-md bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
            <Lock className="h-2.5 w-2.5 text-emerald-400" />
            nexashield://profile-04-sandbox
          </div>
          <span className="font-mono text-[10px] text-accent">:9320 CDP</span>
        </div>

        {/* Shield Telemetry Grid */}
        <div className="my-auto grid grid-cols-3 gap-2 py-3">
          {[
            { label: 'Fingerprint', val: 'Deterministic', sub: 'Canvas·WebGL' },
            { label: 'Vault', val: 'AES-256-GCM', sub: '100k PBKDF2' },
            { label: 'Network', val: 'SOCKS5 GeoIP', sub: '70+ EasyList' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-white/[0.07] bg-black/35 p-2.5"
            >
              <div className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                {item.label}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-white">{item.val}</div>
              <div className="mt-0.5 font-mono text-[9px] text-ink-secondary">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Status Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Epics A–H Verified
          </span>
          <span className="text-ink-muted">Electron · React 18 · Playwright</span>
        </div>
      </div>
    );
  }

  if (type === 'seo-pipeline') {
    const nodes = [
      { step: '01', title: 'Form Trigger', meta: 'Competitor URL' },
      { step: '02', title: 'JS DOM Strip', meta: 'Clean HTML' },
      { step: '03', title: 'Dual GPT-4o', meta: 'LangChain' },
      { step: '04', title: 'Airtable DB', meta: '90 Keywords' },
    ];
    return (
      <div
        className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#121216] to-[#0B0B0E] p-4 sm:p-5`}
      >
        <div className="pointer-events-none absolute right-0 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-primary">
            <Globe className="h-3.5 w-3.5 text-accent" />
            12-Node N8N Content Intelligence
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
            Autonomous
          </span>
        </div>

        {/* 4-Stage Pipeline Flow */}
        <div className="my-auto grid grid-cols-2 gap-2.5 py-3 sm:grid-cols-4">
          {nodes.map((node, idx) => (
            <div
              key={node.step}
              className={`rounded-xl border p-2.5 ${
                idx === 2
                  ? 'border-accent/45 bg-accent/[0.08]'
                  : 'border-white/[0.08] bg-black/40'
              }`}
            >
              <div className="font-mono text-[10px] text-accent">{node.step}</div>
              <div className="mt-1 text-xs font-semibold text-white">{node.title}</div>
              <div className="mt-0.5 font-mono text-[10px] text-ink-secondary">{node.meta}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px] text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3 w-3 text-accent" />
            Semantic Topic Hierarchies + Search Intent
          </span>
          <span className="text-white">90/URL</span>
        </div>
      </div>
    );
  }

  if (type === 'enterprise-pos') {
    const bars = [42, 58, 66, 74, 82, 91, 96, 100];
    return (
      <div
        className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#111216] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 text-accent" />
            <span className="font-mono text-[11px] text-ink-primary">Grafana k6 Load Report</span>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
            100.0% SUCCESS
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 items-end gap-3 py-3">
          <div className="col-span-5 space-y-2">
            <div>
              <div className="font-mono text-[10px] text-ink-muted">CONCURRENT VUs</div>
              <div className="font-mono text-2xl font-bold text-white">300</div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-ink-muted">TRANSACTIONS</div>
              <div className="font-mono text-lg font-semibold text-accent">1,245</div>
            </div>
          </div>

          <div className="col-span-7 flex h-24 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-black/35 p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm transition-all"
                style={{
                  height: `${h}%`,
                  background:
                    i >= 6
                      ? 'linear-gradient(to top, rgba(255,85,0,0.45), #FF5500)'
                      : 'rgba(255,255,255,0.14)',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px] text-ink-secondary">
          <span>29 Modules · FBR/PRAL Fiscal FSM</span>
          <span className="text-white">NestJS · Playwright</span>
        </div>
      </div>
    );
  }

  // dfir-forensics
  return (
    <div
      className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0E11] p-4 font-mono sm:p-5`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-primary">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          dfir-triage — dept-06
        </span>
        <span className="text-[10px] text-ink-muted">6/6 CASES</span>
      </div>

      <div className="my-auto space-y-1.5 py-2 text-[11px] leading-relaxed">
        <div className="text-ink-secondary">
          <span className="text-accent">$</span> vol -f stuxnet.vmem windows.malfind
        </div>
        <div className="text-emerald-400">
          [+] YARA rule matched injected PE header (PID 680)
        </div>
        <div className="text-ink-secondary">
          <span className="text-accent">$</span> ghidra · x64dbg · plaso · aleapp · zeek
        </div>
        <div className="text-white/80">
          [*] Carved PCAP payload &amp; super-timeline verified
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-2.5 text-[10px] text-ink-secondary">
        {['Volatility 3', 'YARA', 'Ghidra', 'Autopsy', 'Wireshark'].map((t) => (
          <span
            key={t}
            className="rounded border border-white/[0.07] bg-white/[0.03] px-2 py-0.5"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

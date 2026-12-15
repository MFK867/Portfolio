import React from 'react';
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
        className={`relative ${heightClass} w-full overflow-hidden rounded-md border border-line bg-[#0E0F12]`}
      >
        <img
          src="/assets/ai-cfo-ui.jpg"
          alt="AI CFO Financial Operations Interface"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (type === 'placement-ai') {
    return (
      <div
        className={`flex ${heightClass} w-full flex-col justify-between rounded-md border border-line bg-[#0E0E10] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-xs">
          <span className="text-ink-primary">pb.tuf.edu.pk/api/v1</span>
          <span className="text-ink-muted">FastAPI · Laravel 12</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-3 py-3">
          <div className="rounded border border-line bg-surface p-3">
            <div className="text-xs font-medium text-ink-primary">CV About-Me API</div>
            <div className="mt-1.5 font-mono text-[11px] text-ink-secondary">
              Groq qwen3.8-27b
            </div>
            <div className="mt-1 font-mono text-[11px] text-ink-muted">
              Fallback: Ollama 3.2:3b
            </div>
          </div>

          <div className="rounded border border-line bg-surface p-3">
            <div className="text-xs font-medium text-ink-primary">Photo Validator API</div>
            <div className="mt-1.5 font-mono text-[11px] text-ink-secondary">
              MediaPipe + OpenCV
            </div>
            <div className="mt-1 font-mono text-[11px] text-ink-muted">
              9-point check · u2net
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
          <span>6 career tracks · 10 styles</span>
          <span className="text-ink-secondary">Live production</span>
        </div>
      </div>
    );
  }

  if (type === 'nexashield') {
    return (
      <div
        className={`flex ${heightClass} w-full flex-col justify-between rounded-md border border-line bg-[#0E0F12] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between gap-2 rounded border border-line bg-surface px-3 py-2 font-mono text-[11px]">
          <span className="truncate text-ink-secondary">nexashield://profile-04-sandbox</span>
          <span className="shrink-0 text-ink-primary">CDP :9320</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          {[
            { label: 'Fingerprints', val: 'Deterministic', sub: 'Canvas · WebGL' },
            { label: 'Vault', val: 'AES-256-GCM', sub: '100k PBKDF2' },
            { label: 'Proxy', val: 'SOCKS5 GeoIP', sub: '70+ EasyList' },
          ].map((item) => (
            <div key={item.label} className="rounded border border-line bg-surface p-2.5">
              <div className="text-[11px] text-ink-muted">{item.label}</div>
              <div className="mt-1 font-mono text-xs font-medium text-ink-primary">{item.val}</div>
              <div className="mt-0.5 font-mono text-[10px] text-ink-secondary">{item.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
          <span>Electron · React 18 · Playwright</span>
          <span className="text-ink-secondary">Epics A–H verified</span>
        </div>
      </div>
    );
  }

  if (type === 'seo-pipeline') {
    const steps = [
      { n: '01', name: 'Form trigger', sub: 'Target URL' },
      { n: '02', name: 'DOM strip', sub: 'JS sanitizer' },
      { n: '03', name: 'Dual GPT-4o', sub: 'LangChain' },
      { n: '04', name: 'Airtable', sub: '90 keywords' },
    ];
    return (
      <div
        className={`flex ${heightClass} w-full flex-col justify-between rounded-md border border-line bg-[#0E0E10] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-xs">
          <span className="text-ink-primary">12-node N8N workflow</span>
          <span className="text-ink-muted">HTML → Airtable</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 py-3 sm:grid-cols-4">
          {steps.map((step) => (
            <div key={step.n} className="rounded border border-line bg-surface p-2.5">
              <div className="font-mono text-[11px] text-ink-muted">{step.n}</div>
              <div className="mt-1 text-xs font-medium text-ink-primary">{step.name}</div>
              <div className="mt-0.5 font-mono text-[10px] text-ink-secondary">{step.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
          <span>Topic hierarchy + intent ranking</span>
          <span className="text-ink-secondary">90 keywords / URL</span>
        </div>
      </div>
    );
  }

  if (type === 'enterprise-pos') {
    const bars = [44, 58, 67, 75, 84, 92, 96, 100];
    return (
      <div
        className={`flex ${heightClass} w-full flex-col justify-between rounded-md border border-line bg-[#0E0E10] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-xs">
          <span className="text-ink-primary">Grafana k6 load benchmark</span>
          <span className="text-ink-secondary">100% pass rate</span>
        </div>

        <div className="my-auto grid grid-cols-12 items-end gap-4 py-3">
          <div className="col-span-5 space-y-2.5">
            <div>
              <div className="text-[11px] text-ink-muted">Concurrent users</div>
              <div className="font-mono text-2xl font-medium text-ink-primary">300 VUs</div>
            </div>
            <div>
              <div className="text-[11px] text-ink-muted">Transactions</div>
              <div className="font-mono text-base text-ink-secondary">1,245 / 1,245</div>
            </div>
          </div>

          <div className="col-span-7 flex h-24 items-end gap-1.5 rounded border border-line bg-surface p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-[2px]"
                style={{
                  height: `${h}%`,
                  backgroundColor: i === bars.length - 1 ? '#F3F3F0' : '#2C2C32',
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[11px] text-ink-muted">
          <span>29 modules · FBR/PRAL fiscal FSM</span>
          <span className="text-ink-secondary">NestJS · Playwright</span>
        </div>
      </div>
    );
  }

  // dfir-forensics
  return (
    <div
      className={`flex ${heightClass} w-full flex-col justify-between rounded-md border border-line bg-[#0D0D0F] p-4 font-mono sm:p-5`}
    >
      <div className="flex items-center justify-between border-b border-line pb-2.5 text-xs">
        <span className="text-ink-primary">dfir-triage · dept-06</span>
        <span className="text-ink-muted">6 cases closed</span>
      </div>

      <div className="my-auto space-y-1.5 py-2 text-[11px] leading-relaxed text-ink-secondary">
        <div>$ vol -f stuxnet.vmem windows.malfind</div>
        <div className="text-ink-primary">YARA match: injected PE section (PID 680)</div>
        <div>$ ghidra · x64dbg · plaso · aleapp · zeek</div>
        <div className="text-ink-muted">PCAP payload carved &amp; super-timeline built</div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-2.5 text-[11px] text-ink-muted">
        <span>Volatility 3 · YARA · Ghidra · Wireshark</span>
        <span className="text-ink-secondary">ZeroDay Reapers</span>
      </div>
    </div>
  );
};

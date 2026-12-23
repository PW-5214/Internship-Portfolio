import type { ReactNode } from 'react';
import {
  BoxSelect,
  Crosshair,
  Database,
  Search,
  Server,
} from 'lucide-react';
import { portfolioData, type TechStripItem } from '../data/portfolio';

function TechIcon({ iconKey }: { iconKey: TechStripItem['iconKey'] }) {
  const icons: Record<TechStripItem['iconKey'], ReactNode> = {
    react: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 text-[#0284C7]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
    javascript: (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#F7DF1E]/85 text-[9px] font-bold text-[#18181B]">
        JS
      </span>
    ),
    html5: (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#E34F26]/12 text-[9px] font-bold text-[#C2410C]">
        H5
      </span>
    ),
    css3: (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#1572B6]/12 text-[9px] font-bold text-[#1D4ED8]">
        C3
      </span>
    ),
    wordpress: (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#21759B]/35 text-[9px] font-bold text-[#21759B]">
        W
      </span>
    ),
    hostinger: <Server className="h-3.5 w-3.5 text-[#673DE6]" />,
    seo: <Search className="h-3.5 w-3.5 text-[#315B96]" />,
    yolo: <Crosshair className="h-3.5 w-3.5 text-[#315B96]" />,
    makesense: <BoxSelect className="h-3.5 w-3.5 text-[#63636B]" />,
    data: <Database className="h-3.5 w-3.5 text-[#315B96]" />,
  };

  return icons[iconKey];
}

export function TechStrip() {
  return (
    <div className="mt-9 border-t border-[#E7E7E5] pt-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="text-xs font-semibold tracking-wider text-[#63636B] uppercase">
          Technologies
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {portfolioData.techStrip.map((tech) => (
            <span
              key={tech.name}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#18181B]"
            >
              <TechIcon iconKey={tech.iconKey} />
              <span>{tech.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

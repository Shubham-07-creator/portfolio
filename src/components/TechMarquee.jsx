import React from 'react';
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiWebrtc,
  SiJavascript,
  SiTailwindcss,
  SiGit,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { portfolioData } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function TechMarquee() {
  const { marquee } = portfolioData;
  const reducedMotion = useReducedMotion();

  const getLogo = (iconName) => {
    switch (iconName) {
      case 'SiReact':
        return <SiReact className="w-4 h-4 text-muted group-hover:text-[#61DAFB] transition-colors" aria-hidden="true" />;
      case 'SiNodedotjs':
        return <SiNodedotjs className="w-4 h-4 text-muted group-hover:text-[#5FA04E] transition-colors" aria-hidden="true" />;
      case 'SiExpress':
        return <SiExpress className="w-4 h-4 text-muted group-hover:text-text transition-colors" aria-hidden="true" />;
      case 'SiMongodb':
        return <SiMongodb className="w-4 h-4 text-muted group-hover:text-[#47A248] transition-colors" aria-hidden="true" />;
      case 'SiSocketdotio':
        return <SiSocketdotio className="w-4 h-4 text-muted group-hover:text-text transition-colors" aria-hidden="true" />;
      case 'SiWebrtc':
        return <SiWebrtc className="w-4 h-4 text-muted group-hover:text-text transition-colors" aria-hidden="true" />;
      case 'FaJava':
        return <FaJava className="w-4 h-4 text-muted group-hover:text-[#ED8B00] transition-colors" aria-hidden="true" />;
      case 'SiJavascript':
        return <SiJavascript className="w-4 h-4 text-muted group-hover:text-[#F7DF1E] transition-colors" aria-hidden="true" />;
      case 'SiTailwindcss':
        return <SiTailwindcss className="w-4 h-4 text-muted group-hover:text-[#06B6D4] transition-colors" aria-hidden="true" />;
      case 'SiGit':
        return <SiGit className="w-4 h-4 text-muted group-hover:text-[#F05032] transition-colors" aria-hidden="true" />;
      default:
        return null;
    }
  };

  const marqueeItems = [...marquee, ...marquee];

  return (
    <section className="py-6 border-y border-border bg-surface/50 relative overflow-hidden">
      {reducedMotion ? (
        <div className="page-container flex flex-wrap gap-3 justify-center">
          {marquee.map((item, idx) => (
            <div
              key={idx}
              className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-2 border border-border text-xs font-mono text-text hover:border-accent transition-colors"
            >
              <span className="transition-colors">
                {getLogo(item.icon)}
              </span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div className="animate-marquee flex items-center gap-6 py-1">
            {marqueeItems.map((item, idx) => (
              <div
                key={idx}
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-2 border border-border text-xs font-mono text-muted hover:text-text hover:border-accent transition-colors shrink-0 cursor-default"
              >
                <span className="transition-colors">
                  {getLogo(item.icon)}
                </span>
                <span className="font-medium text-body group-hover:text-text transition-colors">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

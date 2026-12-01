import React from 'react';
import {
  GraduationCap, Terminal, ScanLine, Sparkles, Table, Network, BarChart3,
  Search, BookOpen, Code2, RefreshCw,
} from 'lucide-react';

const ICONS = { GraduationCap, Terminal, ScanLine, Sparkles, Table, Network, BarChart3, Search, BookOpen, Code2, RefreshCw };

/** Renders a lucide icon by the name stored in data/portfolio.js. */
export function Icon({ name, className = 'w-5 h-5' }) {
  const C = ICONS[name] || Sparkles;
  return <C className={className} aria-hidden="true" />;
}

/** Shared section heading: small mono label, big title, optional intro. */
export function SectionHeading({ label, title, accent, intro }) {
  return (
    <div className="mb-12 sm:mb-14 max-w-3xl">
      <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold tracking-[0.25em] text-ember-500 uppercase">
        <span className="w-6 h-px bg-ember-500" />
        {label}
      </span>
      <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-stone-900">
        {title} {accent && <span className="text-ember-gradient">{accent}</span>}
      </h2>
      {intro && <p className="mt-4 text-stone-600 leading-relaxed">{intro}</p>}
    </div>
  );
}

export function Tag({ children }) {
  return (
    <li className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-ember-600 bg-ember-500/10 border border-ember-500/20">
      {children}
    </li>
  );
}

export const sectionClass = 'relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8';
export const wrapClass = 'max-w-7xl mx-auto';

import React from 'react';

const WORDS = ['LEARN', 'BUILD', 'INNOVATE', 'REPEAT'];

export default function Marquee() {
  const row = Array.from({ length: 4 }, () => WORDS).flat();
  return (
    <div className="relative py-5 border-y border-ember-500/20 bg-ember-500/[0.04] overflow-hidden -rotate-1 scale-[1.02]" role="img" aria-label="Learn. Build. Innovate. Repeat.">
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="mx-6 font-heading text-2xl sm:text-3xl font-extrabold tracking-wider text-transparent [-webkit-text-stroke:1px_rgba(255,138,61,0.7)] flex items-center gap-6">
            {w}
            <span className="w-2 h-2 rounded-full bg-ember-500" />
          </span>
        ))}
      </div>
    </div>
  );
}

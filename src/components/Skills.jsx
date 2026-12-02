import React from 'react';
import { skills, learning } from '../data/portfolio';
import { Icon, SectionHeading, Tag, sectionClass, wrapClass } from './ui';

export default function Skills() {
  return (
    <section id="skills" className={sectionClass}>
      <div className={wrapClass}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12 sm:mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeading
              label="Skills"
              title="What I know &"
              accent="what I'm learning"
              intro="Skills are listed at the level I actually hold them. The learning cards are areas I'm developing right now, not ones I have mastered."
            />
          </div>
        </div>

        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-stone-900 mb-6">What I know</h3>
        <div className="grid sm:grid-cols-2 gap-6">
            {skills.map((s) => (
              <div key={s.name} className="glass-card rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-2xl font-bold text-stone-900">{s.name}</h3>
                  <span className="depth-pop px-2.5 py-1 rounded-lg text-[11px] font-mono text-emerald-700 bg-emerald-500/10 border border-emerald-500/25">{s.level}</span>
                </div>
                <div
                  className="skill-bar mt-6 h-2.5 rounded-full bg-stone-200 overflow-hidden"
                  role="progressbar"
                  aria-label={`${s.name} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={s.value}
                >
                  <i style={{ width: `${s.value}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-xs font-mono text-stone-500">
                  <span>Proficiency</span>
                  <strong className="text-ember-600">{s.value}%</strong>
                </div>
                <p className="mt-5 text-sm text-stone-600 leading-relaxed">{s.note}</p>
              </div>
            ))}
        </div>

        <h3 className="mt-16 font-heading text-2xl sm:text-3xl font-bold text-stone-900 mb-6">What I&apos;m learning</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {learning.map((l) => (
              <article key={l.title} className="glass-card rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="depth-pop p-2.5 rounded-xl bg-ember-500/10 border border-ember-500/25 text-ember-500">
                    <Icon name={l.icon} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-amber-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300" /> Currently learning
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-stone-900">{l.title}</h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">{l.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {l.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </ul>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

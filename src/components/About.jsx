import React from 'react';
import { personalInfo, education } from '../data/portfolio';
import { Icon, SectionHeading, sectionClass, wrapClass } from './ui';

export default function About() {
  return (
    <section id="about" className={sectionClass}>
      <div className={wrapClass}>
        <SectionHeading label="About me" title="Who" accent="I am" />

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8">
            <p className="text-stone-700 leading-relaxed text-base sm:text-lg">{personalInfo.about}</p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {personalInfo.highlights.map((h) => (
                <div key={h.title} className="glass-card rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="depth-pop p-2 rounded-xl bg-ember-500/10 border border-ember-500/25 text-ember-500">
                      <Icon name={h.icon} />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500">{h.badge}</span>
                  </div>
                  <h3 className="font-heading font-bold text-stone-900">{h.title}</h3>
                  <p className="mt-1 text-sm text-stone-600">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8">
            <h3 className="font-heading text-2xl font-bold text-stone-900 mb-6">Education</h3>
            <ol className="relative border-l border-ember-500/30 ml-2 space-y-8">
              {education.map((e) => (
                <li key={e.title} className="pl-6 relative">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-ember-500 shadow-ember" />
                  <span className="text-[11px] font-mono uppercase tracking-widest text-ember-600">{e.period}</span>
                  <h4 className="mt-1 font-heading font-bold text-lg text-stone-900">{e.title}</h4>
                  <p className="text-sm text-stone-600">{e.place}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

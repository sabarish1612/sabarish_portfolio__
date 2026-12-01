import React from 'react';
import { process } from '../data/portfolio';
import { Icon, SectionHeading, sectionClass, wrapClass } from './ui';

export default function Process() {
  return (
    <section id="process" className={sectionClass}>
      <div className={wrapClass}>
        <SectionHeading label="Process" title="How I" accent="work" intro="The loop I follow on every project, from the first question to the last fix." />

        <div className="relative">
        <span className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-ember-500/50 to-transparent" aria-hidden="true" />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {process.map((p) => (
            <li key={p.step} className="glass-card rounded-3xl p-6 text-center">
              <span className="relative mx-auto flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ember-500 to-ember-600 text-white shadow-ember">
                <Icon name={p.icon} className="w-6 h-6" />
              </span>
              <span className="mt-4 block text-[11px] font-mono tracking-widest text-ember-600">STEP {p.step}</span>
              <h3 className="mt-1 font-heading text-xl font-bold text-stone-900">{p.title}</h3>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">{p.desc}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

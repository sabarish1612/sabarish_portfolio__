import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const toTop = () =>
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  return (
    <footer className="border-t border-stone-200 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
        <div>
          <div className="font-heading font-bold tracking-wider text-stone-900">{personalInfo.name.toUpperCase()}</div>
          <p className="text-sm text-stone-600">Designed with curiosity. Built with code.</p>
          <p className="text-xs text-stone-500 mt-1">© {new Date().getFullYear()} {personalInfo.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-xl glass-panel text-stone-700 hover:text-ember-600"><Linkedin className="w-4 h-4" /></a>
          <a href={personalInfo.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl glass-panel text-stone-700 hover:text-ember-600"><Github className="w-4 h-4" /></a>
          <button onClick={toTop} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-panel text-xs font-mono text-stone-700 hover:text-stone-900">
            <ArrowUp className="w-4 h-4 text-ember-500" /> BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}

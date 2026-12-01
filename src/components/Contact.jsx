import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { SectionHeading, sectionClass, wrapClass } from './ui';

export default function Contact() {
  const c = personalInfo.contact;
  const items = [
    { label: 'Name', value: personalInfo.name, Icon: User },
    { label: 'Email', value: c.email, href: `mailto:${c.email}`, Icon: Mail },
    { label: 'Phone', value: c.phone, href: c.phoneHref, Icon: Phone },
    { label: 'Location', value: personalInfo.location, Icon: MapPin },
    { label: 'LinkedIn', value: c.linkedinHandle, href: c.linkedin, external: true, Icon: Linkedin },
    { label: 'GitHub', value: c.githubHandle, href: c.github, external: true, Icon: Github },
  ];

  return (
    <section id="contact" className={sectionClass}>
      <div className={wrapClass}>
        <SectionHeading
          label="Contact"
          title="Let's work"
          accent="together"
          intro="I'm open to entry-level opportunities, professional connections, and chances to learn and contribute to development projects."
        />

        <div className="grid lg:grid-cols-12 gap-6">
          <address className="not-italic lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {items.map(({ label, value, href, external, Icon }) => {
              const inner = (
                <>
                  <span className="depth-pop p-2.5 rounded-xl bg-ember-500/10 border border-ember-500/25 text-ember-500 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <small className="block text-[10px] font-mono uppercase tracking-widest text-stone-500">{label}</small>
                    <b className="block font-semibold text-stone-900 truncate">{value}</b>
                  </span>
                  {href && <ArrowUpRight className="ml-auto w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />}
                </>
              );
              const cls = 'glass-card rounded-2xl p-4 flex items-center gap-4';
              return href ? (
                <a key={label} href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
              ) : (
                <div key={label} className={cls}>{inner}</div>
              );
            })}
          </address>

          <div data-tilt className="lg:col-span-4 rounded-3xl p-7 bg-gradient-to-br from-ember-500 to-ember-600 text-white flex flex-col justify-between shadow-ember">
            <div>
              <h3 className="font-heading text-2xl font-extrabold">Hiring for an entry-level role?</h3>
              <p className="mt-3 text-white/90 text-sm leading-relaxed">
                Have a look at my resume, or drop me an email.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <a href={c.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-ember-600 font-mono font-semibold text-xs hover:bg-white/90">
                <FileText className="w-4 h-4" /> VIEW RESUME
              </a>
              <a href={`mailto:${c.email}`} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/60 font-mono font-semibold text-xs hover:bg-white/15">
                <Mail className="w-4 h-4" /> SEND AN EMAIL
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

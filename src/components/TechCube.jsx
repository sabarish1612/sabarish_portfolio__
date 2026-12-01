import React from 'react';

// One technology per face of the cube.
const FACES = [
  { label: 'Python', sub: 'Core language', tf: 'rotateY(0deg)' },
  { label: 'MySQL', sub: 'Databases', tf: 'rotateY(90deg)' },
  { label: 'OpenCV', sub: 'Computer vision', tf: 'rotateY(180deg)' },
  { label: 'Flask', sub: 'Web apps', tf: 'rotateY(-90deg)' },
  { label: 'HTML/CSS', sub: 'Front end', tf: 'rotateX(90deg)' },
  { label: 'JavaScript', sub: 'Interactivity', tf: 'rotateX(-90deg)' },
];

/** A pure-CSS 3D cube that slowly spins through my tech stack. Hover to pause. */
export default function TechCube() {
  return (
    <div className="cube-scene" role="img" aria-label={`Tech stack: ${FACES.map((f) => f.label).join(', ')}`}>
      <div className="cube" aria-hidden="true">
        {FACES.map((f) => (
          <div key={f.label} className="cube-face" style={{ transform: `${f.tf} translateZ(var(--half))` }}>
            <span className="font-heading text-lg font-extrabold text-stone-900">{f.label}</span>
            <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-ember-600">{f.sub}</span>
          </div>
        ))}
      </div>
      <div className="cube-shadow" aria-hidden="true" />
    </div>
  );
}

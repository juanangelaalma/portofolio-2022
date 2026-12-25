import React, { useLayoutEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi';
import visuala from '../../../assets/byte/visuala.png';
import ballot from '../../../assets/byte/ballot.png';
import zakat from '../../../assets/byte/zakat.png';
import sivre from '../../../assets/images/projects/main/sivre.webp';

const projects = [
  {
    name: 'Visuala AI', art: visuala, category: 'In development',
    intro: 'A platform for creating marketing videos with AI.',
    story: 'I’m building a workflow that connects a Next.js app to third-party AI models. Trigger.dev runs the video generation jobs in the background, while Supabase handles the application data.',
    tools: ['Next.js', 'Supabase', 'Trigger.dev', 'Model APIs'],
  },
  {
    name: 'SIVRE', art: ballot, category: 'Community voting',
    intro: 'An online voting system used by 50+ members to elect their chairperson.',
    story: 'At Remaja Masjid Agung Al Munawwar, I built a dedicated voting app for our internal election. I connected a React interface to a Laravel backend and stored the election data in MySQL.',
    tools: ['Laravel', 'React', 'MySQL', 'Tailwind CSS'], screenshot: sivre,
  },
  {
    name: 'El Muna Zakat', art: zakat, category: 'Donation records',
    intro: 'A donation register for contributions from over 1,000 people.',
    story: 'Volunteers at Masjid Agung Al Munawwar use the app to record cash and rice donations, send receipts via WhatsApp, and reconcile balances at shift handover. A public dashboard shows collection totals.',
    tools: ['Laravel', 'React', 'Inertia.js', 'TypeScript'],
    repo: 'https://github.com/juanangelaalma/elmuna-zakat-v2',
  },
];

export default function Projects() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  useLayoutEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);
  return (
    <section className="projects block" id="projects">
      <div className="wrap">
        <div className="section-top">
          <h2>Selected projects</h2>
          <a className="text-link" href="https://github.com/juanangelaalma"><FiGithub />GitHub <FiArrowUpRight /></a>
        </div>
        <div className="project-grid" data-reveal>
          {projects.map((project) => (
            <button key={project.name} className="project" aria-haspopup="dialog" onClick={() => setSelected(project)}>
              <img src={project.art} alt="" width="160" height="92" />
              <span className="project-copy">
                <span className="kicker">{project.category}</span>
                <strong>{project.name}<FiArrowUpRight aria-hidden="true" /></strong>
                <span>{project.intro}</span>
              </span>
            </button>
          ))}
        </div>
        <details className="archive">
          <summary>More projects</summary>
          <ul>
            <li><strong><a href="https://github.com/MantaSetel/mediku-backend">Mediku <FiArrowUpRight /></a></strong> A mobile app using machine learning to help prevent childhood stunting.</li>
            <li><strong><a href="https://github.com/Aksi-Hijau/aksihijau-backend">AksiHijau <FiArrowUpRight /></a></strong> A tree planting app that recommends plants based on soil type.</li>
            <li><strong>Medianku</strong> A personality assessment based on the Big Five traits.</li>
            <li><strong>Teeth.id</strong> A dental clinic platform for consultations, articles, and discussions.</li>
            <li><strong>Twibb Snap</strong> A canvas editor for adding custom photo frames.</li>
            <li><strong>Bumil Sehat</strong> A pregnancy companion with email reminders.</li>
          </ul>
        </details>
      </div>
      {selected && <dialog ref={dialog} aria-labelledby="project-name" onClose={() => setSelected(null)} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <article>
          <button className="icon-button close" aria-label="Close project" onClick={() => dialog.current.close()}><FiX /></button>
          <span className="kicker">{selected.category}</span>
          <h3 id="project-name">{selected.name}</h3>
          <p>{selected.intro} {selected.story}</p>
          <ul className="tags">{selected.tools.map((item) => <li key={item}>{item}</li>)}</ul>
          {selected.screenshot && <img src={selected.screenshot} alt="SIVRE election interface" />}
          {selected.repo && <a className="text-link" href={selected.repo}><FiGithub />View repository <FiArrowUpRight /></a>}
        </article>
      </dialog>}
    </section>
  );
}

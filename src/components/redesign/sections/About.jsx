import React from 'react';

const toolkit = {
  Backend: 'PHP, Laravel, Ruby on Rails, REST APIs, API integrations',
  'Data & infrastructure': 'MySQL, MariaDB, PostgreSQL, Redis, RabbitMQ, Docker, Linux, Git, GCP',
  Frontend: 'JavaScript, TypeScript, React, Inertia.js',
  Practices: 'Automated testing, TDD, database design, query optimization, Scrum',
};

export default function About() {
  return (
    <section className="block about" id="about">
      <div className="wrap">
        <div className="trail" aria-hidden="true"><span className="sprite runner" /></div>
        <div className="split" data-reveal>
          <div>
            <h2>About me</h2>
            <p>I’m Juan Angela Alma, a backend software engineer based in Gresik, East Java, Indonesia. I like working on the parts of software people count on but rarely see, from payment processing to inventory reconciliation.</p>
            <p>I use Amp, OpenCode, and OMP to help with refactoring and documentation. I write reusable agent skills, review the changes, and validate them with tests.</p>
            <h3>Education</h3>
            <p><strong>Universitas Negeri Surabaya</strong><br />B.Eng. in Informatics Engineering · 2024<br />GPA 3.86/4.00</p>
            <p><strong>Bangkit Academy</strong><br />Cloud Computing · 2023<br />Graduated with distinction · Top 10%</p>
          </div>
          <div className="toolkit">
            <h2>My toolkit</h2>
            <dl>
              {Object.entries(toolkit).map(([title, items]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd><ul className="tags">{items.split(', ').map((item) => <li key={item}>{item}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

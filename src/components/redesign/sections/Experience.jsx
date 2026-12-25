import React from 'react';
import { FiPlus } from 'react-icons/fi';

const roles = [
  {
    company: 'PT Behaestex', location: 'Gresik', date: 'Jul 2024 – Present', role: 'Web Developer',
    work: [
      'Connected the Mekari Jurnal API to internal dashboards for sales, purchasing, and financial reporting. Migrated sales and purchasing data across 12 branches.',
      'Built sales and production planning modules, automated administrative returns, and mapped rules for reconciling ERP inventory discrepancies.',
      'Introduced the application’s first automated test suite to catch regressions before release.',
    ],
  },
  {
    company: 'Vidio', location: 'Jakarta', date: 'Aug 2023 – Dec 2023', role: 'Software Engineer Intern',
    work: [
      'Added subscription eligibility checks, support for subscriptions across countries, and bulk processing for flagged accounts.',
      'Built marketing components with test-driven development and pair programming. Fixed production issues in accounts, subscriptions, and payments.',
    ],
  },
  {
    company: 'Peduly', location: 'Surabaya', date: 'Apr 2023 – Sep 2023', role: 'Web Developer',
    work: ['Led frontend and backend delivery for a crowdfunding platform. Coordinated Scrum sprints, standardized code review and QA, and mentored 10+ developer interns.'],
  },
  {
    company: 'Peduly', location: 'Surabaya', date: 'Sep 2022 – Mar 2023', role: 'Backend Developer',
    work: ['Designed database schemas and REST APIs for a crowdfunding site with 100K+ visits. Integrated Midtrans for 1,000+ transactions and maintained infrastructure for 10K+ active users.'],
  },
];

export default function Experience() {
  return (
    <section className="block experience" id="experience">
      <div className="wrap">
        <h2>Work experience</h2>
        <div className="roles" data-reveal>
          {roles.map(({ date, company, role, location, work }, index) => (
            <details key={date} open={index === 0}>
              <summary>
                <span className="kicker">{date}</span>
                <strong>{company}</strong>
                <span>{role}</span>
                <FiPlus aria-hidden="true" />
              </summary>
              <div className="job"><span className="kicker">{location}, Indonesia</span>
                <div>{work.map((item) => <p key={item}>{item}</p>)}</div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

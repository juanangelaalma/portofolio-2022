import React from 'react';
import { FiArrowUpRight, FiGitMerge, FiGithub } from 'react-icons/fi';

const contributions = [
  ['asasemahmed/openboard', 104, 'Added OpenCode V2 support to the CLI for local and shared boards.'],
  ['theblazehen/awesome-tern', 93, 'Added tern-pets, an animated companion that reacts to shell activity.'],
  ['asasemahmed/openboard', 87, 'Added Gemini CLI setup instructions to the agent connection dialog.'],
  ['serveroshq/panel', 45, 'Fixed singular and plural messages in Laravel Artisan commands and added regression tests.'],
  ['shopware/shopware', 22781, 'Fixed long category names overflowing the storefront menu on small screens.'],
];

export default function OpenSource() {
  return (
    <section className="open-source" id="open-source">
      <div className="wrap contributions">
        <div>
          <h2>Open source</h2>
          <p>Other open source projects have merged 48+ of my pull requests. Here are five of them.</p>
          <a className="text-link" href="https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Ajuanangelaalma+-user%3Ajuanangelaalma&amp;type=pullrequests">
            <FiGithub aria-hidden="true" /> All merged PRs <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <ul data-reveal>
          {contributions.map(([repo, number, description]) => (
            <li key={`${repo}-${number}`}>
              <a href={`https://github.com/${repo}/pull/${number}`}>
                <FiGitMerge className="merge" aria-hidden="true" />
                <span><strong>{repo} <span className="kicker">#{number}</span></strong>{description}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

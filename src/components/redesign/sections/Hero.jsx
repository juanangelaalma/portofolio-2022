import React from 'react';
import { FiArrowDown, FiMail } from 'react-icons/fi';
import Byte from '../common/Byte';
import './Hero.css';

export default function Hero({ night }) {
  return (
    <section id="home" tabIndex={-1} aria-label="Introduction">
      <div className="sky" aria-hidden="true">
        <div className="stars" />
        <div className="clouds" />
        <svg className="birds" viewBox="0 0 84 34" fill="currentColor">
          <path id="bird" d="M0 0h5v2h3v2h2V2h3V0h5v2h-4v2h-3v3H7V4H4V2H0z" />
          <use href="#bird" transform="translate(27 14) scale(.8)" />
          <use href="#bird" transform="translate(56 3) scale(.56)" />
        </svg>
        <div className="valley" />
        <div className="meadow" />
      </div>
      <div className="wrap hero-content">
        <div className="intro">
          <p className="availability"><span />Available for work</p>
          <h1>Hi, I’m <span className="accent">Juan!</span></h1>
          <p className="role">Backend Software Engineer</p>
          <p className="summary">I’ve spent 4+ years building APIs, payment systems, and business tools with PHP, Laravel, and SQL.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <FiArrowDown aria-hidden="true" /></a>
            <a className="button" href="#contact"><FiMail aria-hidden="true" />Contact me</a>
          </div>
        </div>
      </div>
      <Byte night={night} />
      <a href="#projects" className="scroll-hint" aria-label="Scroll to projects">
        <svg width="28" height="24" viewBox="0 0 14 12" fill="currentColor" aria-hidden="true">
          <path id="chevron" d="M1 0h3v2h2v1h2V2h2V0h3v2h-2v2H9v2H5V4H3V2H1z" />
          <use href="#chevron" y="6" />
        </svg>
      </a>
    </section>
  );
}

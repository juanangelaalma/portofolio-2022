import React, { useRef, useState } from 'react';
import { FiArrowUp, FiCopy, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { setFrame } from '../common/Byte';

const email = 'juanangelaalma@gmail.com';

export default function Contact() {
  const laptop = useRef(null);
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Select the email address above to copy it manually.');
    }
  }

  function compose(event) {
    event.preventDefault();
    const body = new FormData(event.currentTarget).get('message');
    window.location.href = `mailto:${email}?subject=Hello%20Juan&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="block contact" id="contact">
      <div className="wrap">
        <div className="split" data-reveal>
          <div>
            <h2>Let’s talk!</h2>
            <p>Have a project in mind or a question about my work? Drop me a line.</p>
            <div className="email">
              <a href={`mailto:${email}`}>{email}</a>
              <button className="icon-button" aria-label="Copy email address" onClick={copyEmail}><FiCopy /></button>
            </div>
            <p role="status">{copyStatus}</p>
            <div className="socials">
              <a className="text-link" href="https://github.com/juanangelaalma"><FiGithub /> GitHub</a>
              <a className="text-link" href="https://linkedin.com/in/juanangelaalma"><FiLinkedin /> LinkedIn</a>
            </div>
          </div>
          <form onSubmit={compose}>
            <label htmlFor="message">Your message</label>
            <span className="sprite laptop" ref={laptop} aria-hidden="true" />
            <textarea id="message" name="message" required maxLength="1000" placeholder="Hi Juan, I’d like to…"
              onInput={(event) => {
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  setFrame(laptop.current, 7, event.target.value.length % 6);
                }
              }} />
            <button className="button primary" type="submit">Open email app <FiMail /></button>
          </form>
        </div>
        <footer>
          <span>© {new Date().getFullYear()} Juan Angela Alma</span>
          <a className="text-link" href="#home">Back to top <FiArrowUp /></a>
        </footer>
      </div>
    </section>
  );
}

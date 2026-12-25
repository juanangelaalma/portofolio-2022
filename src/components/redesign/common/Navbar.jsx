import React, { useEffect, useRef, useState } from 'react';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

const links = ['Home', 'Projects', 'Open source', 'Experience', 'About', 'Contact'].map((name) => ({
  name, id: name.toLowerCase().replace(' ', '-'),
}));

export default function Navbar({ night, toggleTheme }) {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    function update() {
      setScrolled(window.scrollY > 16);
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.34);
      setActive(bottom ? 'contact' : current?.id || 'home');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className={scrolled || menu ? 'bar filled' : 'bar'}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menu) { setMenu(false); toggle.current.focus(); }
      }}>
      <div className="wrap topbar">
        <a href="#home" className="brand" onClick={() => setMenu(false)}>
          <img src={`${process.env.PUBLIC_URL}/icon.png`} alt="" width="39" height="36" />
          <span>Juan Alma<span className="accent">.</span></span>
        </a>
        <div className="tools">
          <button className="icon-button" aria-label={night ? 'Switch to day' : 'Switch to night'} onClick={toggleTheme}>
            {night ? <FiSun /> : <FiMoon />}
          </button>
          <a className="button resume" aria-label="Download CV" href={`${process.env.PUBLIC_URL}/cv.pdf`} download="Juan-Angela-Alma-CV.pdf" onClick={() => setMenu(false)}>
            <span>Download </span>CV <FiDownload aria-hidden="true" />
          </a>
          <button ref={toggle} className="icon-button menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>
            {menu ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main">
          {links.map(({ id, name }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}
              aria-current={active === id ? 'location' : undefined}>{name}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

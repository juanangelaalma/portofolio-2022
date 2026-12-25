import React, { useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/redesign/common/Navbar';
import { setFrame } from './components/redesign/common/Byte';
import Hero from './components/redesign/sections/Hero';
import Projects from './components/redesign/sections/Projects';
import OpenSource from './components/redesign/sections/OpenSource';
import Experience from './components/redesign/sections/Experience';
import About from './components/redesign/sections/About';
import Contact from './components/redesign/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [night, setNight] = useState(() => localStorage.getItem('theme') === 'night');

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const scene = { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.clouds', { yPercent: 36, ease: 'none', scrollTrigger: scene });
      gsap.to('.valley', { yPercent: 30, ease: 'none', scrollTrigger: scene });
      gsap.to('.intro', { yPercent: 26, ease: 'none', scrollTrigger: scene });
      const sky = document.querySelector('#home');
      const drift = gsap.quickTo('.clouds', 'x', { duration: 1.3, ease: 'power2.out' });
      const glide = gsap.quickTo('.birds', 'x', { duration: 0.8, ease: 'power2.out' });
      const lift = gsap.quickTo('.birds', 'y', { duration: 0.8, ease: 'power2.out' });
      function breeze(event) {
        if (event.pointerType !== 'mouse') return;
        const offset = event.clientX / window.innerWidth - 0.5;
        drift(offset * 30);
        glide(offset * -65);
        lift((event.clientY / window.innerHeight - 0.5) * -30);
      }
      sky.addEventListener('pointermove', breeze);
      gsap.utils.toArray('[data-reveal]').forEach((group) => {
        gsap.from(group.children, {
          y: 28, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.09,
          clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 94%', once: true },
        });
      });
      const runner = document.querySelector('.runner');
      gsap.to(runner, {
        x: () => runner.parentElement.clientWidth - runner.clientWidth,
        ease: 'none', scrollTrigger: {
          trigger: '.trail', start: 'top bottom', end: 'top 15%', scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: ({ direction, progress }) => {
            const frame = Math.floor(progress * 56) % 8;
            setFrame(runner, direction > 0 ? 1 : 2, frame);
          },
        },
      });
      return () => {
        sky.removeEventListener('pointermove', breeze);
        runner.style.removeProperty('background-position');
      };
    });
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.querySelector('main'));
    return () => { motion.revert(); resize.disconnect(); };
  }, []);

  function toggleTheme() {
    localStorage.setItem('theme', night ? 'day' : 'night');
    setNight(!night);
  }

  return (
    <div className={night ? 'site night' : 'site'}>
      <a href="#home" className="skip">Skip to content</a>
      <Navbar night={night} toggleTheme={toggleTheme} />
      <main>
        <Hero night={night} />
        <Projects />
        <OpenSource />
        <Experience />
        <About />
        <Contact />
      </main>
    </div>
  );
}

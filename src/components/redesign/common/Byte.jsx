import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// The sheet has eight 192 × 208 cells per row, including blank cells.
export function setFrame(element, row, column) {
  element.style.backgroundPosition = `${column / 7 * 100}% ${row * 10}%`;
}

function Heart() {
  return (
    <svg viewBox="0 0 13 12" className="heart" aria-hidden="true">
      <path fill="#e73649" d="M2 1h3v1h1v1h1V2h1V1h3v1h1v1h1v4h-2v2H9v1H8v1H7v1H6v-1H5v-1H4V9H2V7H0V3h1V2h1z" />
      <path fill="#ffac9e" d="M2 3h3v1H3v1H2z" />
    </svg>
  );
}

const dialogue = [
  'Hi, I’m Byte!',
  'Looking for Juan?',
  'If you hire Juan, you hire me too!',
  'He writes code. I catch bugs.',
  'Want to see our work?',
];
const reactions = ['Purr…', 'Type BYTE!', 'High five!', 'Meow!'];

export default function Byte({ night }) {
  const pet = useRef(null);
  const [message, setMessage] = useState(dialogue[0]);

  useEffect(() => {
    const button = pet.current;
    const sprite = button.querySelector('.sprite');
    const hearts = button.querySelectorAll('.burst');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let count = 0;
    let typed = '';
    let visible = false;
    let playing = false;
    let dialogueIndex = 0;
    let sequence;
    let idleTimer;
    let resetTimer;
    let dialogueTimer;

    function stop() {
      sequence?.kill();
      clearTimeout(idleTimer);
      clearTimeout(resetTimer);
      clearTimeout(dialogueTimer);
      gsap.set(hearts, { opacity: 0 });
      gsap.set(sprite, { clearProps: 'transform' });
    }

    function idle() {
      stop();
      playing = false;
      setMessage(dialogue[dialogueIndex]);
      rest();
      if (!visible || reduced.matches) return;
      dialogueTimer = setTimeout(() => {
        dialogueIndex = (dialogueIndex + 1) % dialogue.length;
        idle();
      }, 5200);
    }

    // Blinking and following the pointer must not restart the dialogue timer.
    function rest() {
      setFrame(sprite, 0, 0);
      if (!visible || reduced.matches) return;
      idleTimer = setTimeout(() => {
        if (night && dialogueIndex === dialogue.length - 1) {
          setMessage('Zzz…');
          sequence = gsap.timeline();
          for (let i = 0; i <= 4; i++) {
            sequence.call(() => setFrame(sprite, 5, i), [], i * 0.16);
          }
        } else {
          setFrame(sprite, 0, 1);
          resetTimer = setTimeout(rest, 145);
        }
      }, 4100);
    }

    function play(row, frames, text, celebrate = false) {
      stop();
      playing = true;
      setMessage(text);
      if (reduced.matches) {
        setFrame(sprite, row, frames[1]);
        resetTimer = setTimeout(idle, 2200);
        return;
      }
      sequence = gsap.timeline();
      frames.forEach((frame, i) => sequence.call(() => setFrame(sprite, row, frame), [], i * 0.13));
      if (celebrate) {
        sequence.to(sprite, { yPercent: -9, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
        sequence.fromTo(hearts, { x: 0, y: 0, scale: 0.4, opacity: 1 }, {
          x: (i) => (i - 2) * 44, y: (i) => -120 - (i % 2) * 35,
          rotation: (i) => 16 * (i - 2), scale: 1.15, opacity: 0,
          stagger: 0.055, duration: 1, ease: 'power1.out',
        }, 0);
      }
      resetTimer = setTimeout(idle, celebrate ? 2450 : 1600);
    }

    function pat() {
      const index = count++ % reactions.length;
      play(index === 2 ? 3 : 6, index === 2 ? [1, 2, 1, 2, 3] : [1, 2, 3, 4, 5], reactions[index], true);
    }

    function wave() {
      if (!playing) play(3, [0, 1, 2, 1, 2, 3, 0], 'Pet me!');
    }

    function look(event) {
      if (!visible || playing || reduced.matches || event.pointerType !== 'mouse') return;
      if (sequence) {
        sequence.kill();
        sequence = undefined;
        setMessage(dialogue[dialogueIndex]);
      }
      const box = button.getBoundingClientRect();
      const angle = Math.atan2(event.clientX - box.left - box.width / 2, box.top + box.height / 3 - event.clientY);
      const direction = (Math.round(angle * 8 / Math.PI) + 16) % 16;
      setFrame(sprite, direction < 8 ? 9 : 10, direction % 8);
      clearTimeout(idleTimer);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(rest, 1400);
    }

    function type(event) {
      if (!visible || event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1 ||
          event.key === ' ' || document.activeElement.closest('textarea, input, [contenteditable]')) return;
      const key = event.key.toLowerCase();
      typed = 'byte'.startsWith(typed + key) ? typed + key : key === 'b' ? 'b' : '';
      if (typed === 'byte') {
        typed = '';
        play(3, [0, 1, 2, 1, 2, 3], 'You found me!', true);
      } else {
        play(7, [0, 1, 2, 3, 4, 5], 'Tap tap tap…');
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      idle();
    });
    observer.observe(button);
    button.addEventListener('click', pat);
    button.addEventListener('pointerenter', wave);
    button.addEventListener('focus', wave);
    window.addEventListener('pointermove', look);
    window.addEventListener('keydown', type);
    reduced.addEventListener('change', idle);
    return () => {
      stop();
      observer.disconnect();
      button.removeEventListener('click', pat);
      button.removeEventListener('pointerenter', wave);
      button.removeEventListener('focus', wave);
      window.removeEventListener('pointermove', look);
      window.removeEventListener('keydown', type);
      reduced.removeEventListener('change', idle);
    };
  }, [night]);

  return (
    <button ref={pet} type="button" className="pet" aria-label="Pet Byte the cat">
      <span className="speech" role="status" aria-live={dialogue.includes(message) || message === 'Zzz…' ? 'off' : 'polite'}>
        <span>{message}</span><Heart />
      </span>
      <span className="sprite" aria-hidden="true" />
      {['one', 'two', 'three'].map((name) => (
        <svg key={name} className={`spark ${name}`} viewBox="0 0 13 15" aria-hidden="true">
          <path fill="currentColor" d="M6 0h1v3h1v2h2v1h3v3h-3v1H8v2H7v3H6v-3H5v-2H3V9H0V6h3V5h2V3h1z" />
          <path fill="#fffba0" d="M6 4h1v3h3v1H7v3H6V8H3V7h3z" />
        </svg>
      ))}
      {[0, 1, 2, 3, 4].map((i) => <span key={i} className="burst"><Heart /></span>)}
    </button>
  );
}

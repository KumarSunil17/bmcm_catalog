'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react';

const slides = [
  { label: 'Biryani', note: 'Aromatic rice, rich spices', image: '/img/biryani.jpg' },
  { label: 'Tandoori', note: 'Straight from the tandoor', image: '/img/tandoori.jpg' },
  { label: 'Paneer', note: 'A vegetarian favourite', image: '/img/paneer.jpg' }
];

export default function FeaturedShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing || hovering) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [playing, hovering, index]);

  function select(next) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section
      className="showcase"
      aria-label="Featured menu categories"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) setPlaying(false);
      }}
    >
      <div className="showcase-stage" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((slide, i) => (
          <div className={`showcase-frame${index === i ? ' is-current' : ''}`} aria-hidden={index !== i} key={slide.label}>
            <img src={slide.image} alt="" width="600" height="480" fetchPriority={i === 0 ? 'high' : 'auto'} />
            <div className="showcase-caption">
              <span className="showcase-kicker">From our menu</span>
              <h2>{slide.label}</h2>
              <p>{slide.note}</p>
            </div>
          </div>
        ))}
        <div className="showcase-count" aria-hidden="true">0{index + 1} / 0{slides.length}</div>
      </div>
      <div className="showcase-controls">
        <button type="button" className="showcase-arrow" aria-label="Previous featured category" onClick={() => select(index - 1)}>‹</button>
        <div className="showcase-dots" role="group" aria-label="Featured categories">
          {slides.map((slide, i) => (
            <button type="button" className="showcase-dot" key={slide.label} aria-label={`Show ${slide.label}`} aria-pressed={i === index} onClick={() => select(i)} />
          ))}
        </div>
        <button type="button" className="showcase-arrow" aria-label="Next featured category" onClick={() => select(index + 1)}>›</button>
        <button type="button" className="showcase-play" onClick={() => setPlaying((current) => !current)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </section>
  );
}

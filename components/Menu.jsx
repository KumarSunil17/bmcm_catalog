'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, CATEGORY_COUNTS, PRODUCTS } from '../lib/menu';

const motionPreference = () => window.matchMedia('(prefers-reduced-motion: reduce)');

const catById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

function DietMark({ veg, decorative = false }) {
  if (veg === null) return null;
  return (
    <svg
      className={`diet-mark ${veg ? 'veg' : 'nonveg'}`}
      viewBox="0 0 16 16"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : veg ? 'Vegetarian' : 'Non-vegetarian'}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <rect x="1" y="1" width="14" height="14" fill="#fffaf0" stroke="currentColor" strokeWidth="2" />
      {veg ? <circle cx="8" cy="8" r="4" fill="currentColor" /> : <path d="M8 3.6 12.4 11.2H3.6Z" fill="currentColor" />}
    </svg>
  );
}

function Price({ p }) {
  if (p.cols) {
    return (
      <div className="price multi">
        {p.prices.map((v, i) => (
          <span key={i}>
            <small>{p.cols[i]}</small>₹{v}
          </span>
        ))}
      </div>
    );
  }
  return <div className="price">₹{p.prices[0]}</div>;
}

export default function Menu() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [diet, setDiet] = useState('all');
  const toolbarRef = useRef(null);
  const resultsRef = useRef(null);
  const previousCategory = useRef(cat);
  const previousFilters = useRef({ q, cat, diet });
  const countRef = useRef(null);

  const list = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false;
      if (diet === 'veg' && p.veg !== true) return false;
      if (diet === 'nonveg' && p.veg !== false) return false;
      const catName = catById[p.cat].name.toLowerCase();
      return tokens.every((t) => p.hay.includes(t) || catName.includes(t));
    });
  }, [q, cat, diet]);

  const sections = useMemo(
    () =>
      CATEGORIES.map((c) => {
        const items = list.filter((p) => p.cat === c.id);
        const groups = [];
        items.forEach((p) => {
          const last = groups[groups.length - 1];
          if (last && last.id === p.group) last.items.push(p);
          else groups.push({ id: p.group, sub: p.sub, items: [p] });
        });
        return { c, items, groups };
      }).filter((s) => s.items.length),
    [list]
  );

  // Scroll to the first product shown whenever the category changes.
  useEffect(() => {
    if (previousCategory.current === cat) return;
    previousCategory.current = cat;
    const results = resultsRef.current;
    const toolbar = toolbarRef.current;
    if (!results || !toolbar) return;
    const topbar = document.querySelector('.topbar');
    const stickyOffset = (topbar ? topbar.offsetHeight : 57) + toolbar.offsetHeight + 12;
    const top = results.getBoundingClientRect().top + window.scrollY - stickyOffset;
    window.scrollTo({ top: Math.max(top, 0), behavior: motionPreference().matches ? 'instant' : 'smooth' });
  }, [cat]);

  // Reveal every result once per filter change, when it actually enters the viewport.
  useEffect(() => {
    const previous = previousFilters.current;
    previousFilters.current = { q, cat, diet };
    if (previous.q === q && previous.cat === cat && previous.diet === diet) return;
    const preference = motionPreference();
    if (preference.matches || !resultsRef.current) return;

    const animations = new Set();
    let observer;
    function reveal(target, delay = 0) {
      if (!target?.animate || preference.matches) return;
      const animation = target.animate(
        [{ opacity: .3, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
        { duration: 300, delay, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }

    function start() {
      reveal(countRef.current);
      const targets = resultsRef.current?.querySelectorAll('.cat-head, .card') ?? [];
      if (!('IntersectionObserver' in window)) {
        targets.forEach((target) => reveal(target));
        return;
      }
      observer = new IntersectionObserver((entries) => {
        let stagger = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          reveal(entry.target, Math.min(stagger++ * 24, 96));
        }
      }, { threshold: .15 });
      targets.forEach((target) => observer.observe(target));
    }

    // Let typing settle before restarting the reveal; clicks respond immediately.
    let timer;
    if (previous.cat === cat && previous.diet === diet) timer = window.setTimeout(start, 140);
    else start();

    function stop() {
      window.clearTimeout(timer);
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }
    preference.addEventListener('change', stop);
    return () => {
      preference.removeEventListener('change', stop);
      stop();
    };
  }, [q, cat, diet]);

  function pickCat(id) {
    setCat(id);
  }

  function reset() {
    setQ('');
    setCat('all');
    setDiet('all');
  }

  return (
    <section id="menu" className="menu">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <p className="section-sub">Browse every dish from our catalog. Search by name or filter by category.</p>

        <div className="toolbar" ref={toolbarRef}>
          <div className="toolbar-row">
            <label className="search">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4.2-4.2" />
              </svg>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search dishes, e.g. paneer tikka, biryani…"
                autoComplete="off"
                aria-label="Search the menu"
              />
            </label>
            <div className="diet" role="group" aria-label="Diet filter">
              <button type="button" className={`diet-btn${diet === 'all' ? ' active' : ''}`} aria-pressed={diet === 'all'} onClick={() => setDiet('all')}>All</button>
              <button type="button" className={`diet-btn${diet === 'veg' ? ' active' : ''}`} aria-pressed={diet === 'veg'} onClick={() => setDiet('veg')}><DietMark veg decorative />Veg</button>
              <button type="button" className={`diet-btn${diet === 'nonveg' ? ' active' : ''}`} aria-pressed={diet === 'nonveg'} onClick={() => setDiet('nonveg')}><DietMark veg={false} decorative />Non-Veg</button>
            </div>
          </div>
          <div className="chips" role="group" aria-label="Categories">
            <button type="button" className={`chip${cat === 'all' ? ' active' : ''}`} aria-pressed={cat === 'all'} onClick={() => pickCat('all')}>
              All <small>{PRODUCTS.length}</small>
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip${cat === c.id ? ' active' : ''}`}
                aria-pressed={cat === c.id}
                onClick={(e) => {
                  pickCat(c.id);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: motionPreference().matches ? 'instant' : 'smooth' });
                }}
              >
                <span aria-hidden="true">{c.icon}</span> {c.name} <small>{CATEGORY_COUNTS[c.id]}</small>
              </button>
            ))}
          </div>
        </div>

        <p className="result-count" ref={countRef} aria-live="polite">
          {list.length === PRODUCTS.length
            ? `Showing all ${PRODUCTS.length} dishes`
            : `Showing ${list.length} of ${PRODUCTS.length} dishes`}
        </p>

        <div ref={resultsRef}>
        {sections.map(({ c, items, groups }) => (
          <section className="category" id={`cat-${c.id}`} key={c.id}>
            <div className="cat-head">
              {c.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.img} alt="" loading="lazy" width="64" height="64" />
              ) : (
                <span className="thumb-icon" aria-hidden="true">{c.icon}</span>
              )}
              <h3>{c.name}</h3>
              <span className="cat-count">{items.length} item{items.length > 1 ? 's' : ''}</span>
            </div>
            {groups.map((g) => (
              <div key={g.id}>
                {(groups.length > 1 || g.sub.toLowerCase() !== c.name.toLowerCase()) && <h5 className="sub">{g.sub}</h5>}
                <div className="grid">
                  {g.items.map((p) => (
                    <article className="card" key={p.id}>
                      <div className="card-main">
                        <DietMark veg={p.veg} />
                        <div>
                          <h4>{p.name}</h4>
                          {p.containsEgg && <p className="egg-label">Contains egg</p>}
                          {p.unit && <p className="unit">{p.unit}</p>}
                        </div>
                      </div>
                      <Price p={p} />
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
        </div>

        {list.length === 0 && (
          <div className="empty">
            <p>No dishes match your search.</p>
            <button type="button" className="btn btn-small" onClick={reset}>Clear filters</button>
          </div>
        )}
        <p className="fineprint">
          Prices are in Indian Rupees (₹) as per our current catalog and may change. Please call us to confirm prices and for bulk or event orders.
        </p>
      </div>
    </section>
  );
}

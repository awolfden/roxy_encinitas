import React, { useRef, useState } from 'react';
import { useMenuImages } from '../hooks/useMenuImages';
import specials from '../images/SpecialsSummer2024.jpg';
import dinner from '../images/DinnerSpring2025.png';
import lunch from '../images/LunchSpring2025.png';
import brunch from '../images/BrunchSpring2025.png';
import desserts from '../images/enci_COVIDDessert.jpg';
import drinks from '../images/enci_COVIDDrinks.jpg';

// Menus are images the owner uploads in /admin; the bundled files are fallbacks.
const SECTIONS = [
  { id: 'specials', label: 'Specials', fallback: specials },
  { id: 'dinner', label: 'Dinner', hint: 'From 5 PM', fallback: dinner },
  { id: 'lunch', label: 'Lunch', hint: 'Tue–Sun', fallback: lunch },
  { id: 'brunch', label: 'Brunch', hint: 'Sat–Sun', fallback: brunch },
  { id: 'desserts', label: 'Desserts', fallback: desserts },
  { id: 'drinks', label: 'Drinks', hint: 'HH 3–6', fallback: drinks },
];

// Cloudinary serves a file as a download when fl_attachment is in the path.
function downloadUrl(url) {
  return url.includes('/upload/') ? url.replace('/upload/', '/upload/fl_attachment/') : url;
}

export default function BillOfFare() {
  const { menuImages, loading } = useMenuImages();
  const [active, setActive] = useState(1);
  const tabs = useRef([]);
  const section = SECTIONS[active];
  const uploaded = menuImages[section.id] || {};
  const src = uploaded.imageUrl || section.fallback;
  const updated = uploaded.updatedAt
    ? new Date(uploaded.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : null;

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SECTIONS.length) % SECTIONS.length;
    setActive(next);
    tabs.current[next] && tabs.current[next].focus();
  };

  return (
    <section className="wrap menu" id="menu" aria-labelledby="menu-title">
      <div className="menu-index">
        <h2 id="menu-title">Bill of fare</h2>
        <p className="menu-intro">
          Classic cocktails and plates for the table. Menus change with the season; this is the
          latest sheet from the kitchen.
        </p>
        <div className="tabs" role="tablist" aria-label="Menus" onKeyDown={onKeyDown}>
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={i === active}
              aria-controls="menu-sheet"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {s.label}
              {s.hint && <span>{s.hint}</span>}
            </button>
          ))}
        </div>
      </div>

      <figure className="sheet" id="menu-sheet" role="tabpanel" aria-labelledby={`tab-${section.id}`}>
        {loading ? (
          <div className="sheet-loading">Fetching the latest menu…</div>
        ) : (
          <a href={src} target="_blank" rel="noopener noreferrer" className="sheet-link">
            <img src={src} alt={`${section.label} menu`} loading="lazy" />
          </a>
        )}
        <figcaption className="sheet-bar">
          <span className="label">
            {section.label}
            {updated ? ` · updated ${updated}` : ''}
          </span>
          <span className="sheet-actions">
            <a className="btn" href={src} target="_blank" rel="noopener noreferrer">
              Full size
            </a>
            <a className="btn btn-solid" href={downloadUrl(src)} download>
              Download
            </a>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

import React from 'react';
import RoxyLogo from './RoxyLogo';
import gramophone from '../images/gramophone_cut.png';
import { HOURS, LINKS, VENUE } from '../data/venue';
import { formatDate, formatMinutes, laParts, openStatus } from '../lib/time';

function HoursToday({ now }) {
  const today = HOURS[laParts(now).weekday];
  if (today.closed) return <>Closed today</>;
  return (
    <>
      {today.day} {formatMinutes(today.open)}–{formatMinutes(today.close)}
    </>
  );
}

const SECTIONS = [
  { href: '#tonight', label: 'Tonight' },
  { href: '#music', label: 'Music' },
  { href: '#menu', label: 'Menu' },
  { href: '#visit', label: 'Visit' },
  { href: '#gift', label: 'Gift Cards' },
];

export default function Masthead({ now }) {
  const status = openStatus(now);
  return (
    <header className="wrap masthead" id="top">
      <div className="nameplate">
        <div className="ear ear-left">
          <img className="cut" src={gramophone} alt="" />
          <div>
            <b>Live music</b>
            every night we're open. Closed Mondays.
          </div>
        </div>
        <a href="#top" className="nameplate-link" aria-label="The Roxy Encinitas, back to top">
          <RoxyLogo className="nameplate-logo" />
        </a>
        <div className="ear ear-right">
          <b>
            <span className={status.open ? 'status-dot is-open' : 'status-dot'} aria-hidden="true" />
            {status.open ? 'Open now' : 'Closed now'}
          </b>
          <HoursToday now={now} />
          <br />
          Happy hour 3–6 PM
        </div>
      </div>

      <div className="dateline">
        <span>{formatDate(now, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
        <span>{VENUE.address1} · Encinitas</span>
        <span>Walk-ins welcome</span>
        <span className="dateline-status">
          <span className={status.open ? 'status-dot is-open' : 'status-dot'} aria-hidden="true" />
          {status.text}
        </span>
      </div>

      <nav className="section-index" aria-label="Sections">
        <ul>
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn-red" href={LINKS.reserve} target="_blank" rel="noopener noreferrer">
          Reserve a table
        </a>
      </nav>
    </header>
  );
}

export function Dock() {
  return (
    <nav className="dock" aria-label="Quick actions">
      <a href="#tonight">Tonight</a>
      <a href="#menu">Menu</a>
      <a href={LINKS.directions} target="_blank" rel="noopener noreferrer">
        Map
      </a>
      <a className="dock-reserve" href={LINKS.reserve} target="_blank" rel="noopener noreferrer">
        Reserve
      </a>
    </nav>
  );
}

import React, { Suspense, lazy, useState } from 'react';
import wordmark from '../images/roxy_blocks.png';
import { HOURS } from '../data/venue';
import { eventsForDay } from '../hooks/useCalendarEvents';
import { dayKeyOffset, formatDate, formatMinutes, formatTime, laParts } from '../lib/time';

const MonthView = lazy(() => import('./MonthView'));

function nextOpenAfter(weekday) {
  for (let i = 1; i <= 7; i += 1) {
    const h = HOURS[(weekday + i) % 7];
    if (!h.closed) return `${h.day} at ${formatMinutes(h.open)}`;
  }
  return '';
}

function Day({ date, index, events, loading, onOpen }) {
  const { key, weekday } = laParts(date);
  const hours = HOURS[weekday];
  const shows = eventsForDay(events, key);
  const label = formatDate(date, { month: 'short', day: 'numeric' });
  const className = ['day', index === 0 && 'day-today', hours.closed && shows.length === 0 && 'day-dark']
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className}>
      <h3>
        {formatDate(date, { weekday: 'short' })}
        <small>
          {label}
          {index === 0 ? ' · today' : ''}
        </small>
      </h3>
      {loading ? (
        <p className="day-note">Checking the calendar…</p>
      ) : hours.closed && shows.length === 0 ? (
        <p className="day-note">Closed. Back {nextOpenAfter(weekday)}.</p>
      ) : shows.length === 0 ? (
        <p className="day-note">No sets listed yet.</p>
      ) : (
        <ul className="listings">
          {shows.map((show) => (
            <li key={show.id}>
              <time dateTime={show.start.toISOString()}>
                {show.allDay ? 'All day' : formatTime(show.start)}
                {show.slot ? ` · ${show.slot}` : ''}
                {hours.closed ? ' · Special event' : ''}
              </time>
              <button type="button" className="listing-title" onClick={() => onOpen(show)}>
                {show.title}
              </button>
              {show.ticketUrl && (
                <a className="listing-tickets" href={show.ticketUrl} target="_blank" rel="noopener noreferrer">
                  Tickets
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function WeekBill({ now, events, status, reload, onOpenEvent }) {
  const [view, setView] = useState('week');
  const days = Array.from({ length: 7 }, (_, i) => {
    const key = dayKeyOffset(now, i);
    return new Date(`${key}T12:00:00`);
  });

  return (
    <>
      <section className="marquee" id="music" aria-label="Live music">
        <img className="marquee-wordmark" src={wordmark} alt="Roxy" width="1860" height="305" />
        <p className="marquee-tag">Live music, every night we're open</p>
      </section>

      <section className="wrap week" aria-labelledby="week-title">
        <div className="week-head">
          <h2 id="week-title">This week's bill</h2>
          <div className="toggle" role="group" aria-label="Calendar view">
            <button type="button" aria-pressed={view === 'week'} onClick={() => setView('week')}>
              Week
            </button>
            <button type="button" aria-pressed={view === 'month'} onClick={() => setView('month')}>
              Month
            </button>
          </div>
        </div>

        {status === 'error' && (
          <p className="week-error">
            The calendar didn’t load. Check your connection and{' '}
            <button type="button" className="link-button" onClick={reload}>
              try again
            </button>
            .
          </p>
        )}

        {view === 'week' ? (
          <ol className={status === 'loading' ? 'days is-loading' : 'days'} aria-busy={status === 'loading'}>
            {days.map((date, i) => (
              <Day key={i} date={date} index={i} events={events} loading={status === 'loading'} onOpen={onOpenEvent} />
            ))}
          </ol>
        ) : (
          <Suspense fallback={<p className="day-note">Loading the month…</p>}>
            <MonthView events={events} onOpen={onOpenEvent} />
          </Suspense>
        )}
      </section>
    </>
  );
}

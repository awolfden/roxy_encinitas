import React from 'react';
import plate from '../images/gramophone_plate.jpg';
import { HOURS, LINKS } from '../data/venue';
import { eventsForDay, splitTonight } from '../hooks/useCalendarEvents';
import { formatDate, formatTime, laParts, openStatus } from '../lib/time';
import Seal from './Seal';

function nextShowText(show) {
  if (!show) return '';
  const day = formatDate(show.start, { weekday: 'short', month: 'short', day: 'numeric' });
  const special = HOURS[laParts(show.start).weekday].closed ? 'Special event: ' : '';
  return ` Next up: ${day}${show.allDay ? '' : ` · ${formatTime(show.start)}`} · ${special}${show.title}.`;
}

function nextLine(status, upcoming, nowMinutes, calendarStatus, sets, nextShow) {
  if (calendarStatus === 'loading') return 'Checking tonight’s bill…';
  if (status.closedToday) return `Closed today. Back ${status.reopen}.${nextShowText(nextShow)}`;
  if (!upcoming) {
    const live = sets.some((s) => s.state === 'now');
    if (sets.length && !live) return `That’s all for tonight’s music.${nextShowText(nextShow)}`;
    if (!sets.length && nextShow) return nextShowText(nextShow).trim();
    return null;
  }
  const diff = upcoming.minutes - nowMinutes;
  if (diff <= 90) return `Next set in ${diff} minute${diff === 1 ? '' : 's'}.`;
  return `Next set at ${formatTime(upcoming.start)}.`;
}

function SetRow({ set, onOpen }) {
  return (
    <li className={`act act-${set.state}`}>
      <time dateTime={set.start.toISOString()}>{set.allDay ? 'All day' : formatTime(set.start)}</time>
      <div>
        <h3>
          <button type="button" className="act-title" onClick={() => onOpen(set)}>
            {set.title}
          </button>
        </h3>
        {set.state === 'now' && <span className="slug">On stage now</span>}
        {set.slot && set.state !== 'now' && <span className="set-slot">{set.slot} set</span>}
        {set.description && <p>{set.description.split('\n')[0]}</p>}
      </div>
    </li>
  );
}

export default function NowPlaying({ now, events, calendarStatus, onOpenEvent }) {
  const { key, minutes } = laParts(now);
  const status = openStatus(now);
  const { sets, upcoming } = splitTonight(eventsForDay(events, key), minutes);
  const nextShow = events.find((e) => e.dayKey > key && !e.isClosedNote) || null;
  const line = nextLine(status, upcoming, minutes, calendarStatus, sets, nextShow);

  return (
    <section className="wrap front" id="tonight" aria-labelledby="tonight-title">
      <h1 id="tonight-title" className="front-title">
        Tonight on the Roxy stage
      </h1>

      <figure className="plate">
        <img
          src={plate}
          width="1400"
          height="933"
          alt="An antique horn gramophone among upholstered parlor chairs"
        />
        <Seal />
        <figcaption>The Roxy’s emblem: a horn gramophone of the 1920s.</figcaption>
      </figure>

      <div className="deck">
        <p>
          A 1920s room on Coast Highway 101, here since 1978. Pull up a chair: the cocktails are
          the classics, the plates are meant for sharing, and a band plays every night we’re open,
          from the afternoon into the night.
        </p>
        <p>Walk in, or book a table for dinner. Tuesday through Sunday, lunch through last call.</p>
      </div>

      <aside className="bill" aria-labelledby="now-playing-title">
        <h2 id="now-playing-title">Now playing</h2>
        {line && (
          <p className="bill-next" aria-live="polite">
            {line}
          </p>
        )}

        {calendarStatus === 'error' && (
          <p className="bill-empty">
            Tonight’s bill didn’t load. <a href="#music">See the week’s calendar</a> or call us.
          </p>
        )}
        {calendarStatus === 'ready' && sets.length === 0 && !status.closedToday && (
          <p className="bill-empty">No sets listed for today yet. The week’s bill is below.</p>
        )}
        {sets.length > 0 && (
          <ol className="acts">
            {sets.map((set) => (
              <SetRow key={set.id} set={set} onOpen={onOpenEvent} />
            ))}
          </ol>
        )}

        <div className="bill-actions">
          <a className="btn btn-red" href={LINKS.reserve} target="_blank" rel="noopener noreferrer">
            Reserve on OpenTable
          </a>
          <a className="btn" href={LINKS.directions} target="_blank" rel="noopener noreferrer">
            Directions
          </a>
        </div>
        <p className="walkin">Walk-ins always welcome at the bar.</p>
      </aside>
    </section>
  );
}

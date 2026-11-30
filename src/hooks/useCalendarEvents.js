import { useCallback, useEffect, useState } from 'react';
import { laParts } from '../lib/time';

// Public Google Calendar for the venue. The API key is restricted to the site's
// referrers in Google Cloud; keep it that way.
const GOOGLE_API_KEY = 'AIzaSyAMcCW7mJqkNNPoAWNG7VnI3n7pjo-3bcg';
const CALENDAR_ID = 'info@roxyencinitas.com';

const isUrl = (value) => /^https?:\/\//i.test((value || '').trim());

const stripHtml = (value) =>
  (value || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();

// Staff title events like "Happy Hour - Doctors & Drifters"; split off the set name.
const SLOT = /^(happy hour|brunch|lunch|dinner|late set|late)\s*[-–—:]\s*(.+)$/i;

function toEvent(item) {
  if (item.status !== 'confirmed' || !item.start) return null;
  const allDay = !item.start.dateTime;
  const start = allDay ? new Date(`${item.start.date}T12:00:00`) : new Date(item.start.dateTime);
  const summary = (item.summary || 'Live music').trim();
  const slotMatch = summary.match(SLOT);
  return {
    id: item.id,
    title: slotMatch ? slotMatch[2].trim() : summary,
    slot: slotMatch ? slotMatch[1].replace(/\b\w/g, (c) => c.toUpperCase()) : null,
    description: stripHtml(item.description),
    // Staff put ticket links in the event's location field.
    ticketUrl: isUrl(item.location) ? item.location.trim() : null,
    start,
    allDay,
    dayKey: allDay ? item.start.date : laParts(start).key,
    minutes: allDay ? -1 : laParts(start).minutes,
    isClosedNote: /\bclosed\b/i.test(item.summary || ''),
  };
}

export function useCalendarEvents() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('loading');

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const timeMin = new Date();
      timeMin.setFullYear(timeMin.getFullYear() - 1);
      const url =
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events` +
        `?key=${GOOGLE_API_KEY}&maxResults=2500&singleEvents=true&orderBy=startTime&timeMin=${timeMin.toISOString()}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      const list = (data.items || []).map(toEvent).filter(Boolean);
      list.sort((a, b) => a.start - b.start);
      setEvents(list);
      setStatus('ready');
    } catch (err) {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { events, status, reload: load };
}

// Shows grouped by LA day key, closed notes excluded.
export function eventsForDay(events, key) {
  return events.filter((e) => e.dayKey === key && !e.isClosedNote);
}

// A set counts as "on stage" from its start until the next set starts,
// capped at three hours.
export function splitTonight(todays, nowMinutes) {
  const timed = todays.filter((e) => e.minutes >= 0);
  let currentId = null;
  timed.forEach((e, i) => {
    const next = timed[i + 1];
    const end = Math.min(next ? next.minutes : Infinity, e.minutes + 180);
    if (nowMinutes >= e.minutes && nowMinutes < end) currentId = e.id;
  });
  const upcoming = timed.find((e) => e.minutes > nowMinutes) || null;
  const stateOf = (e) => {
    if (e.id === currentId) return 'now';
    if (e.minutes >= 0 && e.minutes < nowMinutes) return 'past';
    return 'later';
  };
  return { sets: todays.map((e) => ({ ...e, state: stateOf(e) })), upcoming };
}

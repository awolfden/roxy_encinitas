import { useEffect, useState } from 'react';
import { HOURS, TIME_ZONE } from '../data/venue';

const partsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  weekday: 'short',
});

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Wall-clock parts of a Date in Los Angeles.
export function laParts(date) {
  const p = {};
  partsFormatter.formatToParts(date).forEach(({ type, value }) => {
    p[type] = value;
  });
  return {
    key: `${p.year}-${p.month}-${p.day}`,
    weekday: WEEKDAYS.indexOf(p.weekday),
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}

// 'YYYY-MM-DD' key for the LA calendar day `offset` days after `date`.
export function dayKeyOffset(date, offset) {
  return laParts(new Date(date.getTime() + offset * 86400000)).key;
}

export function formatMinutes(mins) {
  const m = mins % 1440;
  if (m === 0) return '12 AM';
  const h = Math.floor(m / 60);
  const mm = m % 60;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return mm ? `${h12}:${String(mm).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  minute: '2-digit',
});

export function formatTime(date) {
  return timeFormatter.format(date).replace(':00', '');
}

export function formatDate(date, opts) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, ...opts }).format(date);
}

export function hoursLabel(h) {
  return h.closed ? 'Closed' : `${formatMinutes(h.open)} – ${formatMinutes(h.close)}`;
}

// Open/closed status for the venue at `now`.
export function openStatus(now) {
  const { weekday, minutes } = laParts(now);
  const today = HOURS[weekday];
  if (!today.closed && minutes >= today.open && minutes < today.close) {
    return { open: true, text: `Open now · until ${formatMinutes(today.close)}` };
  }
  if (!today.closed && minutes < today.open) {
    return { open: false, text: `Opens today at ${formatMinutes(today.open)}` };
  }
  for (let i = 1; i <= 7; i += 1) {
    const next = HOURS[(weekday + i) % 7];
    if (!next.closed) {
      const when = i === 1 ? 'tomorrow' : next.day;
      return {
        open: false,
        closedToday: today.closed,
        text: `Closed · opens ${when} at ${formatMinutes(next.open)}`,
        reopen: `${next.day} at ${formatMinutes(next.open)}`,
      };
    }
  }
  return { open: false, text: 'Closed' };
}

// Re-renders every minute so open status and "on stage now" stay current.
export function useNow(intervalMs = 60000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

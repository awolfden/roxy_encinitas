import React, { useEffect, useRef } from 'react';
import { formatDate, formatTime } from '../lib/time';

export default function EventDialog({ event, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!event) return undefined;
    const previous = document.activeElement;
    closeRef.current && closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('has-dialog');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('has-dialog');
      previous && previous.focus && previous.focus();
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button ref={closeRef} type="button" className="dialog-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </button>
        <p className="dialog-when">
          {formatDate(event.start, { weekday: 'long', month: 'long', day: 'numeric' })}
          {!event.allDay && ` · ${formatTime(event.start)}`}
          {event.slot && ` · ${event.slot} set`}
        </p>
        <h2 id="dialog-title">{event.title}</h2>
        {event.description && <p className="dialog-body">{event.description}</p>}
        {event.ticketUrl && (
          <a className="btn btn-red" href={event.ticketUrl} target="_blank" rel="noopener noreferrer">
            Get tickets
          </a>
        )}
      </div>
    </div>
  );
}

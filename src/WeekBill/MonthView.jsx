import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

export default function MonthView({ events, onOpen }) {
  const byId = new Map(events.map((e) => [e.id, e]));
  const fcEvents = events
    .filter((e) => !e.isClosedNote)
    .map((e) => ({ id: e.id, title: e.title, start: e.start, allDay: e.allDay }));

  return (
    <div className="month">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{ left: 'prev', center: 'title', right: 'next' }}
        events={fcEvents}
        eventClick={(info) => {
          info.jsEvent.preventDefault();
          const ev = byId.get(info.event.id);
          if (ev) onOpen(ev);
        }}
        height="auto"
        dayMaxEventRows={3}
        fixedWeekCount={false}
        showNonCurrentDates={false}
        eventDisplay="list-item"
        displayEventEnd={false}
        eventTimeFormat={{ hour: 'numeric', minute: '2-digit', meridiem: 'short' }}
      />
    </div>
  );
}

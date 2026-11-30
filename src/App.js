import React, { useCallback, useState } from 'react';
import './styles/fonts.css';
import './styles/site.css';
import Admin from './Admin/Admin';
import Masthead, { Dock } from './Masthead/Masthead';
import NowPlaying from './NowPlaying/NowPlaying';
import WeekBill from './WeekBill/WeekBill';
import EventDialog from './WeekBill/EventDialog';
import BillOfFare from './BillOfFare/BillOfFare';
import Visit from './Visit/Visit';
import GiftCard from './GiftCard/GiftCard';
import LastCall from './LastCall/LastCall';
import { useCalendarEvents } from './hooks/useCalendarEvents';
import { useNow } from './lib/time';

function Site() {
  const now = useNow();
  const { events, status, reload } = useCalendarEvents();
  const [openEvent, setOpenEvent] = useState(null);
  const closeEvent = useCallback(() => setOpenEvent(null), []);

  return (
    <div className="site">
      <a className="skip-link" href="#tonight">
        Skip to tonight's bill
      </a>
      <Masthead now={now} />
      <main>
        <NowPlaying now={now} events={events} calendarStatus={status} onOpenEvent={setOpenEvent} />
        <WeekBill now={now} events={events} status={status} reload={reload} onOpenEvent={setOpenEvent} />
        <BillOfFare />
        <Visit now={now} />
        <GiftCard />
      </main>
      <LastCall />
      <Dock />
      <EventDialog event={openEvent} onClose={closeEvent} />
    </div>
  );
}

export default function App() {
  if (window.location.pathname === '/admin') return <Admin />;
  return <Site />;
}

// Designed and coded by Adam Wolfman, adamwolfman.com

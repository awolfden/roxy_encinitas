import React from 'react';
import { HOURS, LINKS, SERVICE_HOURS, VENUE } from '../data/venue';
import { hoursLabel, laParts } from '../lib/time';

export default function Visit({ now }) {
  const today = laParts(now).weekday;
  // Week listed Monday-first, the way the bar thinks about it.
  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <section className="wrap visit" id="visit" aria-labelledby="visit-title">
      <div className="visit-col">
        <h2 id="visit-title">Find us</h2>
        <address>
          {VENUE.address1}
          <br />
          {VENUE.address2}
        </address>
        <p>On the 101 in downtown Encinitas. Walk-ins welcome, or reserve a table on OpenTable.</p>
        <div className="stack">
          <a className="btn btn-red" href={LINKS.reserve} target="_blank" rel="noopener noreferrer">
            Reserve on OpenTable
          </a>
          <a className="btn" href={LINKS.directions} target="_blank" rel="noopener noreferrer">
            Get directions
          </a>
          <a className="btn" href={VENUE.phoneHref}>
            Call {VENUE.phone}
          </a>
        </div>
      </div>

      <div className="visit-col">
        <h3>Hours</h3>
        <table className="hours">
          <tbody>
            {order.map((i) => (
              <tr key={i} className={i === today ? 'is-today' : undefined}>
                <th scope="row">
                  {HOURS[i].day}
                  {i === today && <span className="visually-hidden"> (today)</span>}
                </th>
                <td>{hoursLabel(HOURS[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="hours-also">Also served</h3>
        <table className="hours">
          <tbody>
            {SERVICE_HOURS.map((s) => (
              <tr key={s.label}>
                <th scope="row">{s.label}</th>
                <td>{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="visit-col">
        <div className="map-frame">
          <iframe className="map" title="Map to The Roxy Encinitas" src={LINKS.map} loading="lazy" />
        </div>
        <p className="visit-mail">
          Band booking: <a href={`mailto:${VENUE.booking}`}>{VENUE.booking}</a>
          <br />
          Everything else: <a href={`mailto:${VENUE.email}`}>{VENUE.email}</a>
        </p>
      </div>
    </section>
  );
}

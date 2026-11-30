import React from 'react';
import { LINKS } from '../data/venue';

// Restaurant Guru 2019 "Recommended" award, set as an ink seal on the lead photo.
export default function Seal() {
  return (
    <a
      className="seal"
      href={LINKS.restaurantGuru}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Recommended by Restaurant Guru, 2019"
    >
      <svg viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <path id="seal-ring" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
        </defs>
        <circle cx="75" cy="75" r="73" fill="rgba(31, 20, 13, 0.62)" />
        <circle cx="75" cy="75" r="72" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="75" cy="75" r="67" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="75" cy="75" r="42" fill="none" stroke="currentColor" strokeWidth="1" />
        <text className="seal-ring" fontSize="10.5">
          <textPath href="#seal-ring" textLength="346" lengthAdjust="spacing">
            Restaurant Guru · Recommended · Encinitas ·
          </textPath>
        </text>
        <path
          className="seal-star"
          d="M75 46l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L75 67.6 66.6 72l1.6-9.4-6.8-6.6 9.4-1.4z"
        />
        <text className="seal-year" x="75" y="96" textAnchor="middle" fontSize="22">
          2019
        </text>
      </svg>
    </a>
  );
}

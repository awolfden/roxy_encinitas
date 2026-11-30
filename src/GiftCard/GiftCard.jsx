import React from 'react';
import gramophone from '../images/gramophone_cut.png';
import { LINKS } from '../data/venue';

export default function GiftCard() {
  return (
    <section className="wrap classified" id="gift" aria-labelledby="gift-title">
      <img className="cut cut-large" src={gramophone} alt="" />
      <div>
        <h2 id="gift-title">Give the gift of a night out</h2>
        <p>Roxy gift cards, good for dinner, drinks and a seat by the band.</p>
      </div>
      <a className="btn btn-solid" href={LINKS.giftCards} target="_blank" rel="noopener noreferrer">
        Buy a gift card
      </a>
    </section>
  );
}

import React, { useState } from 'react';
import gramophone from '../images/gramophone_cut.png';
import { LINKS, VENUE } from '../data/venue';

// Mailchimp signup stays behind the same switch the old pop-up used.
const SIGNUP_ENABLED = process.env.REACT_APP_ENABLE_EMAIL_CAPTURE === 'true';
const SUBSCRIBE_URL =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:8888/.netlify/functions/subscribe'
    : '/.netlify/functions/subscribe';

function Signup() {
  const [form, setForm] = useState({ fname: '', email: '' });
  const [state, setState] = useState('idle');

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(SUBSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fname: form.fname.trim(), lname: '', email: form.email.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('done');
    } catch (err) {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <p className="signup-done" role="status">
        You're on the list. Watch your inbox for the week's bill and your 10% off.
      </p>
    );
  }

  return (
    <form className="signup" onSubmit={submit}>
      <div className="signup-fields">
        <label>
          <span className="visually-hidden">First name</span>
          <input name="fname" placeholder="First name" autoComplete="given-name" required value={form.fname} onChange={update} />
        </label>
        <label>
          <span className="visually-hidden">Email</span>
          <input name="email" type="email" placeholder="you@email.com" autoComplete="email" required value={form.email} onChange={update} />
        </label>
        <button type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Joining…' : 'Join'}
        </button>
      </div>
      {state === 'error' && (
        <p className="signup-error" role="alert">
          That didn't go through. Check the email address and try again, or ask us at the bar.
        </p>
      )}
    </form>
  );
}

export default function LastCall() {
  return (
    <footer className="last-call">
      <div className="wrap last-call-grid">
        <div>
          <h2>Last call</h2>
          {SIGNUP_ENABLED ? (
            <>
              <p>Get on the list for the week's bill, and 10% off your next in-person visit.</p>
              <Signup />
            </>
          ) : (
            <p>Thanks for reading. See you at the bar.</p>
          )}
        </div>
        <div>
          <p className="label">The Roxy Encinitas</p>
          <p>
            {VENUE.address1}
            <br />
            <a href={VENUE.phoneHref}>{VENUE.phone}</a>
            <br />
            <a href={LINKS.giftCards} target="_blank" rel="noopener noreferrer">Gift cards</a>
            {' · '}
            <a href={LINKS.shop} target="_blank" rel="noopener noreferrer">Online shop</a>
          </p>
        </div>
        <div>
          <img className="cut cut-light" src={gramophone} alt="" />
          <p>
            Also pouring in Denver:{' '}
            <a href={LINKS.denver} target="_blank" rel="noopener noreferrer">Broadway Roxy</a>, 554 S Broadway.
          </p>
        </div>
      </div>
      <div className="wrap last-call-small">
        <span>Est. 1978</span>
        <span>Closed Mondays</span>
      </div>
    </footer>
  );
}

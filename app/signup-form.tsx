'use client';

import { FormEvent, useState } from 'react';

type SignupFormProps = { id: string };
const SIGNUP_ADDRESS = 'hello@avocadotech.me';

export default function SignupForm({ id }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent('Avocado early access');
    const body = encodeURIComponent(`Please add ${email.trim()} to the Avocado early access list.`);
    window.location.href = `mailto:${SIGNUP_ADDRESS}?subject=${subject}&body=${body}`;
    setMessage('Your email app should open with a request. Send the message to join the list.');
  }

  return (
    <div className="signup-wrap">
      <form className="signup" onSubmit={submit} aria-describedby={`${id}-note ${id}-status`}>
        <label htmlFor={`${id}-email`}>Email address</label>
        <div className="signup-control">
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
          <button type="submit">
            Join early access{' '}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
      <p id={`${id}-note`} className="form-note">We’ll email you when there’s a spot to try Avocado.</p>
      <p id={`${id}-status`} className="form-status" role="status" aria-live="polite">{message}</p>
      <p className="form-fallback">If it doesn’t open, email <a href={`mailto:${SIGNUP_ADDRESS}`}>{SIGNUP_ADDRESS}</a>.</p>
    </div>
  );
}

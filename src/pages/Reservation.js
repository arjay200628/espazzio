import { useState } from 'react';
import { Dialog, h, PageIntro, Photo } from '../components/ui.js';

const manila = 'Asia/Manila';
const today = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: manila, year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
const formatDate = date => new Intl.DateTimeFormat('en-PH', {
  dateStyle: 'long', timeStyle: 'short', timeZone: manila
}).format(date) + ' (Philippine time)';

const fields = [
  ['name', 'Customer name', 'text', { autoComplete: 'name', minLength: 2, maxLength: 80 }],
  ['email', 'Email address', 'email', { autoComplete: 'email', maxLength: 120 }],
  ['phone', 'Contact number', 'tel', { autoComplete: 'tel', maxLength: 24 }],
  ['date', 'Reservation date', 'date', {}],
  ['time', 'Preferred time', 'time', {}],
  ['guests', 'Number of guests', 'number', { min: 1, max: 12, step: 1, defaultValue: 2 }]
];

export default function ReservationPage() {
  const [confirmed, setConfirmed] = useState(null);
  const [pending, setPending] = useState(null);
  const [error, setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const digits = values.phone.replace(/\D/g, '');
    const name = values.name.trim();
    if (name.length < 2 || !/^\+?[0-9().\s-]+$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
      setError('Enter a name and a valid contact number with 7 to 15 digits.');
      return;
    }
    const date = new Date(values.date + 'T' + values.time + ':00+08:00');
    if (!Number.isFinite(date.getTime()) || date <= new Date()) {
      setError('Choose a future date and time in the Philippines.');
      return;
    }
    setError('');
    setPending({ name, date, guests: values.guests, requests: values.requests.trim() });
  }
  const form = h('form', { onSubmit: submit },
    h('h2', null, 'Reservation details'),
    h('p', { className: 'muted' }, 'Preferred times use Philippine time.'),
    h('div', { className: 'row g-3' }, fields.map(([name, label, type, options]) =>
      h('label', { key: name, className: 'col-sm-6' }, label, h('input', {
        ...options, name, type, required: true, className: 'form-control', min: name === 'date' ? today() : options.min
      })))),
    h('label', { className: 'd-block mt-3' }, 'Special requests (optional)',
      h('textarea', { className: 'form-control', name: 'requests', rows: 3, maxLength: 400 })),
    error && h('p', { className: 'form-error mt-3', role: 'alert' }, error),
    h('button', { className: 'btn cafe-button mt-4' }, 'Review demo reservation'));
  return h('div', null,
    h(PageIntro, { label: 'Demo reservations', title: 'Save a seat.', text: 'Try the booking form with sample details. Real reservation inquiries go through Facebook.' }),
    h('section', { className: 'container section-space' },
      h('div', { className: 'reservation-layout' }, h(Photo, { name: 'cafe' }),
        h('div', { className: 'reservation-form' }, confirmed
          ? h('div', { role: 'status' }, h('h2', null, 'Demo reservation confirmed'),
            h('p', null, confirmed.name + ', your sample reservation is for ' + confirmed.guests + ' guest(s) on ' + formatDate(confirmed.date) + '.'),
            h('button', { type: 'button', className: 'btn cafe-button', onClick: () => setConfirmed(null) }, 'Book another demo table'))
          : form))),
    pending && h(Dialog, { title: 'Review demo reservation', onClose: () => setPending(null) },
      h('p', null, pending.name + ' · ' + pending.guests + ' guest(s)'),
      h('p', null, formatDate(pending.date)),
      pending.requests && h('p', null, 'Special requests: ' + pending.requests),
      h('button', { type: 'button', className: 'btn cafe-button', onClick: () => { setConfirmed(pending); setPending(null); } }, 'Confirm demo reservation')));
}

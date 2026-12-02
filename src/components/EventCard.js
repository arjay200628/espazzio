import { h, Photo } from './ui.js';

export function EventCard({ entry }) {
  const [name, schedule, photo, details] = entry;
  return h('article', { className: 'event-card' }, h(Photo, { name: photo }), h('div', null,
    h('p', { className: 'eyebrow' }, schedule), h('h3', null, name), h('p', null, details)));
}

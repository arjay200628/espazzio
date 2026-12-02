import { h, PageIntro } from '../components/ui.js';
import { events } from '../data/events.js';
import { EventCard } from '../components/EventCard.js';

export function EventsPage() {
  return h('div', null, h(PageIntro, { label: 'Events and promotions', title: 'Something to look forward to.', text: 'These sample events and promotions show what a café calendar could look like.' }),
    h('div', { className: 'container section-space product-grid' }, events.map(entry => h(EventCard, { key: entry[0], entry }))));
}

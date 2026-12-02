import { h, SectionTitle } from './ui.js';
import { facebook } from '../data/site.js';

export function Visit() {
  return h('section', { className: 'visit-band' }, h('div', { className: 'container visit-layout' },
    h(SectionTitle, { label: 'Visit us', title: 'Find your corner.', text: 'San Fernando, Pampanga, Philippines' }),
    h('div', null, h('p', null, 'Check the café’s Facebook page for current hours, directions, and inquiries.'),
      h('a', { href: facebook, target: '_blank', rel: 'noreferrer', className: 'btn cream-button' }, 'Visit Espazzio on Facebook'))));
}

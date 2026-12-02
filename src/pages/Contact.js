import { h, PageIntro } from '../components/ui.js';
import { facebook } from '../data/site.js';
import { Split } from '../components/Split.js';

export function ContactPage() {
  return h('div', null, h(PageIntro, { label: 'Visit us', title: 'See you in San Fernando.', text: 'Find Espazzio in San Fernando, Pampanga.' }),
    h('div', { className: 'container section-space' }, h(Split, { photo: 'hero', title: 'Plan your visit.', text: 'For the current schedule, exact address, and real reservation inquiries, contact the café directly.' },
      h('a', { href: facebook, target: '_blank', rel: 'noreferrer', className: 'btn cafe-button' }, 'See Espazzio on Facebook'))));
}

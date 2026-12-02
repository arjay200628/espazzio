import { h, PageIntro } from '../components/ui.js';
import { MenuBrowser } from '../components/MenuBrowser.js';

export function MenuPage({ onSelect }) {
  return h('div', null,
    h(PageIntro, { label: 'The Espazzio menu', title: 'Find your usual.', text: 'Coffee, all-day plates, and something sweet. Products, prices, and availability are illustrative.' }),
    h('section', { className: 'container section-space', 'aria-label': 'Browse products' }, h(MenuBrowser, { onSelect })));
}

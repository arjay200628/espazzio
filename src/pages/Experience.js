import { h, PageIntro } from '../components/ui.js';
import { experiences } from '../data/experiences.js';
import { Split } from '../components/Split.js';

export function ExperiencePage() {
  return h('div', null, h(PageIntro, { label: 'The café experience', title: 'Make yourself at home.', text: 'A corner for focus, a table for friends, and time for one more cup.' }),
    h('div', { className: 'container section-space experience-list' }, experiences.map(([title, photo, text], index) => h(Split, { key: title, photo, title, text, reverse: index % 2 === 1 }))));
}

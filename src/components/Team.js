import { h, SectionTitle } from './ui.js';
import { team } from '../data/team.js';

export function Team() {
  return h('section', { className: 'container section-space team-section' },
    h(SectionTitle, { label: 'Behind the counter', title: 'Meet the café crew', text: 'Sample team profiles for this website concept.' }),
    h('div', { className: 'team-list' }, team.map(([name, job]) =>
      h('div', { key: name }, h('h3', null, name), h('p', null, job)))));
}

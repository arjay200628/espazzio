import { h, PageIntro } from '../components/ui.js';
import { Split } from '../components/Split.js';
import { Team } from '../components/Team.js';

export function AboutPage() {
  return h('div', null, h(PageIntro, { label: 'Our story', title: 'A neighborhood café in San Fernando.', text: 'Coffee, all-day breakfast, and a quiet place to catch up.' }),
    h('div', { className: 'container section-space' }, h(Split, { photo: 'cafe', label: 'Espazzio', title: 'A place to linger.', text: 'The café imagery shared for this project shows warm interiors, a coffee counter, and tables suited to both quiet breaks and conversations.' })),
    h(Team));
}

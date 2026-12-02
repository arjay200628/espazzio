import { h, Link } from '../components/ui.js';

export function NotFound() {
  return h('div', { className: 'container section-space' },
    h('h1', null, 'Page unavailable'), h(Link, { to: '/', className: 'btn cafe-button' }, 'Back to home'));
}

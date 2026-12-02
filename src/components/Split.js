import { h, Photo, SectionTitle } from './ui.js';

export function Split({ photo, label, title, text, reverse = false, children }) {
  return h('section', { className: 'split ' + (reverse ? 'split-reverse' : '') },
    h(Photo, { name: photo }),
    h('div', { className: 'split-copy' }, h(SectionTitle, { label, title, text }), children));
}

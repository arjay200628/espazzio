import React, { useEffect, useRef } from 'react';
import { facebook } from '../data/site.js';
import { photos } from '../data/gallery.js';

import { imageAssets } from '../data/images.js';
export const h = React.createElement;
export const routes = [
  ['/', 'Home'], ['/menu', 'Our Menu'], ['/about', 'Our Story'], ['/experience', 'The Experience'],
  ['/gallery', 'Gallery'], ['/events', 'Events'], ['/reservation', 'Reserve a Table'], ['/contact', 'Visit Us'], ['/cart', 'Your Order']
];

export function Link({ to, children, ...props }) {
  function follow(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.pathname + location.search !== to) history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  return h('a', { ...props, href: to, onClick: follow }, children);
}
export function Photo({ name, eager, ...props }) {
  return h('img', { src: imageAssets[name], alt: photos[name][1], loading: eager ? 'eager' : 'lazy', ...props });
}
export function SectionTitle({ label, title, text }) {
  return h('header', { className: 'section-title' },
    label && h('p', { className: 'eyebrow' }, label),
    h('h2', null, title),
    text && h('p', { className: 'muted' }, text));
}
export function PageIntro({ label, title, text }) {
  return h('header', { className: 'page-intro text-center' }, h('div', { className: 'container' },
    h('p', { className: 'eyebrow' }, label), h('h1', null, title), h('p', null, text)));
}
export function Dialog({ title, onClose, drawer, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);
  return h('dialog', { ref, className: drawer ? 'overlay-panel drawer' : 'overlay-panel', 'aria-label': title,
    onCancel: event => { event.preventDefault(); onClose(); },
    onClick: event => { if (event.target === event.currentTarget) onClose(); }
  }, h('div', { className: 'dialog-body' },
    h('header', { className: 'dialog-title d-flex justify-content-between align-items-center' },
      h('h2', null, title), h('button', { type: 'button', className: 'icon-button', 'aria-label': 'Close dialog', onClick: onClose }, '×')),
    children));
}
export function Footer() {
  return h('footer', { className: 'footer' }, h('div', { className: 'container' },
    h('div', { className: 'row g-4' },
      h('div', { className: 'col-md-4' }, h(Link, { to: '/', className: 'wordmark' }, 'Espazzio.'), h('p', null, 'Coffee, comfort, and connection in San Fernando, Pampanga.')),
      h('nav', { className: 'col-md-5 footer-links', 'aria-label': 'Footer' }, routes.map(([to, label]) => h(Link, { key: to, to }, label))),
      h('div', { className: 'col-md-3' }, h('a', { href: facebook, target: '_blank', rel: 'noreferrer' }, 'Espazzio on Facebook'))),
    h('p', { className: 'footer-note' }, 'Espazzio student redesign • Demonstration website')));
}

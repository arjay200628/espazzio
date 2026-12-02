import { Dialog, h, Photo } from './ui.js';
import { gallery, photos } from '../data/gallery.js';

export function GalleryGrid({ onSelect }) {
  return h('div', { className: 'gallery-grid' }, gallery.map((name, index) =>
    h('button', { key: name, type: 'button', onClick: () => onSelect(index), 'aria-label': 'View photo: ' + photos[name][1] }, h(Photo, { name }))));
}
export function GalleryDialog({ index, setIndex, close }) {
  function step(offset) { setIndex((index + offset + gallery.length) % gallery.length); }
  return h(Dialog, { title: 'Photo gallery', onClose: close },
    h(Photo, { name: gallery[index], className: 'gallery-preview' }),
    h('div', { className: 'd-flex align-items-center justify-content-between gap-2 mt-3' },
      h('button', { type: 'button', className: 'btn outline-button', onClick: () => step(-1) }, 'Previous'),
      h('span', { 'aria-live': 'polite' }, (index + 1) + ' of ' + gallery.length),
      h('button', { type: 'button', className: 'btn outline-button', onClick: () => step(1) }, 'Next')));
}

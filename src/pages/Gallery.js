import { h, PageIntro } from '../components/ui.js';
import { GalleryGrid } from '../components/Gallery.js';

export function GalleryPage({ onGallery }) {
  return h('div', null, h(PageIntro, { label: 'Photo journal', title: 'A few café moments.', text: 'Illustrative photos for this Espazzio website concept.' }),
    h('div', { className: 'container section-space' }, h(GalleryGrid, { onSelect: onGallery })));
}

import { h, Link, Photo, SectionTitle } from '../components/ui.js';
import { faqs } from '../data/site.js';
import { products } from '../data/products.js';
import { testimonials } from '../data/testimonials.js';
import { Split } from '../components/Split.js';
import { Team } from '../components/Team.js';
import { Visit } from '../components/Visit.js';
import { GalleryGrid } from '../components/Gallery.js';
import { MenuBrowser, ProductCard } from '../components/MenuBrowser.js';

export function Home({ onSelect, onGallery }) {
  return h('div', null,
    h('section', { className: 'hero' },
      h(Photo, { name: 'hero', eager: true, className: 'hero-photo', fetchPriority: 'high' }),
      h('div', { className: 'container hero-content' },
        h('p', { className: 'eyebrow' }, 'Neighborhood café · San Fernando, Pampanga'),
        h('h1', null, 'Good coffee.\nQuiet spaces.\n', h('em', null, 'Real moments.')),
        h('p', { className: 'hero-description' }, 'A cozy spot for your first cup, a slow breakfast, and the catch-up you’ve been meaning to have.'),
        h('div', { className: 'd-flex flex-wrap gap-3' },
          h(Link, { to: '/menu', className: 'btn cream-button' }, 'Explore the menu'),
          h(Link, { to: '/reservation', className: 'btn ghost-button' }, 'Reserve a table')))),
    h('div', { className: 'container section-space' },
      h(Split, { photo: 'cafe', label: 'Our story', title: 'A little room to slow down.', text: 'Espazzio is a café in San Fernando, Pampanga, with coffee, all-day breakfast, and room to linger.' },
        h(Link, { to: '/about', className: 'text-link' }, 'Get to know Espazzio'))),
    h('section', { className: 'cream-section' }, h('div', { className: 'container section-space' },
      h(SectionTitle, { label: 'From the demo menu', title: 'House favorites' }),
      h('div', { className: 'product-grid' }, [products[0], products[1], products[5]].map(product =>
        h(ProductCard, { key: product.id, product, onSelect }))))),
    h('div', { className: 'container section-space' },
      h(Split, { reverse: true, photo: 'breakfast', label: 'All-day breakfast', title: 'Breakfast on your schedule.', text: 'Eggs, toast, and familiar favorites for early starts and lazy afternoons.' },
        h(Link, { to: '/menu?category=All-Day%20Breakfast', className: 'btn outline-button' }, 'Browse breakfast'))),
    h('section', { className: 'experience-band' }, h('div', { className: 'container section-space' },
      h(Split, { photo: 'friends', label: 'The café experience', title: 'A table for whatever the day brings.', text: 'Study by yourself, work through an idea, or split dessert with someone you’ve missed.' },
        h(Link, { to: '/experience', className: 'btn cream-button' }, 'Explore the café experience')))),
    h('section', { className: 'container section-space' }, h(SectionTitle, { label: 'Sample menu', title: 'What are you in the mood for?' }), h(MenuBrowser, { preview: true, onSelect })),
    h('section', { className: 'cream-section' }, h('div', { className: 'container section-space' },
      h(Split, { reverse: true, photo: 'peach', label: 'Sample seasonal special', title: 'Honey Peach Season', text: 'A sparkling peach refresher with honey, for afternoons that call for something cold.' },
        h(Link, { to: '/events', className: 'text-link' }, 'See events and specials')))),
    h(Team),
    h('section', { className: 'quote-band text-center' }, h('div', { className: 'container' },
      h('h2', null, 'Sample guest notes'),
      h('div', { className: 'row g-4' },
        testimonials.map(({ quote, guest }) => h('blockquote', { key: guest, className: 'col-md' }, quote, h('cite', null, guest + ' · Fictional guest')))))),
    h('section', { className: 'container section-space' },
      h(SectionTitle, { label: 'Photo journal', title: 'Around the café', text: 'Illustrative photography inspired by the Espazzio aesthetic.' }),
      h(GalleryGrid, { onSelect: onGallery }), h(Link, { to: '/gallery', className: 'text-link mt-4' }, 'View the gallery')),
    h('section', { className: 'container section-space faq' }, h(SectionTitle, { label: 'Good to know', title: 'Frequently asked questions' }),
      faqs.map(([question, answer]) => h('details', { key: question, name: 'espazzio-faq' }, h('summary', null, question), h('p', null, answer)))),
    h(Visit));
}

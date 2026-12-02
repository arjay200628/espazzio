
import { events, experiences, facebook, faqs, gallery, photos, products, team } from './data.js';
import { Dialog, h, Link, PageIntro, Photo, SectionTitle } from './ui.js';
import { MenuBrowser, ProductCard } from './menu.js';

function Split({ photo, label, title, text, reverse = false, children }) {
  return h('section', { className: 'split ' + (reverse ? 'split-reverse' : '') },
    h(Photo, { name: photo }),
    h('div', { className: 'split-copy' }, h(SectionTitle, { label, title, text }), children));
}
function GalleryGrid({ onSelect }) {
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
function Team() {
  return h('section', { className: 'container section-space team-section' },
    h(SectionTitle, { label: 'Behind the counter', title: 'Meet the café crew', text: 'Sample team profiles for this website concept.' }),
    h('div', { className: 'team-list' }, team.map(([name, job]) =>
      h('div', { key: name }, h('h3', null, name), h('p', null, job)))));
}
function Visit() {
  return h('section', { className: 'visit-band' }, h('div', { className: 'container visit-layout' },
    h(SectionTitle, { label: 'Visit us', title: 'Find your corner.', text: 'San Fernando, Pampanga, Philippines' }),
    h('div', null, h('p', null, 'Check the café’s Facebook page for current hours, directions, and inquiries.'),
      h('a', { href: facebook, target: '_blank', rel: 'noreferrer', className: 'btn cream-button' }, 'Visit Espazzio on Facebook'))));
}
function EventCard({ entry }) {
  const [name, schedule, photo, details] = entry;
  return h('article', { className: 'event-card' }, h(Photo, { name: photo }), h('div', null,
    h('p', { className: 'eyebrow' }, schedule), h('h3', null, name), h('p', null, details)));
}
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
        h('blockquote', { className: 'col-md' }, '“I came to finish a chapter and stayed for another coffee.”', h('cite', null, 'Lia · Fictional guest')),
        h('blockquote', { className: 'col-md' }, '“A slow breakfast and enough time to catch up properly.”', h('cite', null, 'Paolo · Fictional guest'))))),
    h('section', { className: 'container section-space' },
      h(SectionTitle, { label: 'Photo journal', title: 'Around the café', text: 'Illustrative photography inspired by the Espazzio aesthetic.' }),
      h(GalleryGrid, { onSelect: onGallery }), h(Link, { to: '/gallery', className: 'text-link mt-4' }, 'View the gallery')),
    h('section', { className: 'container section-space faq' }, h(SectionTitle, { label: 'Good to know', title: 'Frequently asked questions' }),
      faqs.map(([question, answer]) => h('details', { key: question, name: 'espazzio-faq' }, h('summary', null, question), h('p', null, answer)))),
    h(Visit));
}
export function AboutPage() {
  return h('div', null, h(PageIntro, { label: 'Our story', title: 'A neighborhood café in San Fernando.', text: 'Coffee, all-day breakfast, and a quiet place to catch up.' }),
    h('div', { className: 'container section-space' }, h(Split, { photo: 'cafe', label: 'Espazzio', title: 'A place to linger.', text: 'The café imagery shared for this project shows warm interiors, a coffee counter, and tables suited to both quiet breaks and conversations.' })),
    h(Team));
}
export function ExperiencePage() {
  return h('div', null, h(PageIntro, { label: 'The café experience', title: 'Make yourself at home.', text: 'A corner for focus, a table for friends, and time for one more cup.' }),
    h('div', { className: 'container section-space experience-list' }, experiences.map(([title, photo, text], index) => h(Split, { key: title, photo, title, text, reverse: index % 2 === 1 }))));
}
export function EventsPage() {
  return h('div', null, h(PageIntro, { label: 'Events and promotions', title: 'Something to look forward to.', text: 'These sample events and promotions show what a café calendar could look like.' }),
    h('div', { className: 'container section-space product-grid' }, events.map(entry => h(EventCard, { key: entry[0], entry }))));
}
export function GalleryPage({ onGallery }) {
  return h('div', null, h(PageIntro, { label: 'Photo journal', title: 'A few café moments.', text: 'Illustrative photos for this Espazzio website concept.' }),
    h('div', { className: 'container section-space' }, h(GalleryGrid, { onSelect: onGallery })));
}
export function ContactPage() {
  return h('div', null, h(PageIntro, { label: 'Visit us', title: 'See you in San Fernando.', text: 'Find Espazzio in San Fernando, Pampanga.' }),
    h('div', { className: 'container section-space' }, h(Split, { photo: 'hero', title: 'Plan your visit.', text: 'For the current schedule, exact address, and real reservation inquiries, contact the café directly.' },
      h('a', { href: facebook, target: '_blank', rel: 'noreferrer', className: 'btn cafe-button' }, 'See Espazzio on Facebook'))));
}

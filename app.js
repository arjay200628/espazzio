import { createRoot } from 'react-dom/client';
import { Fragment, Suspense, lazy, useEffect, useState } from 'react';
import 'bootswatch/dist/lux/bootstrap.min.css';
import './style.css';
import './interaction.css';
import { Dialog, Footer, h, Link, PageIntro, routes } from './ui.js';
import { MenuPage, OrderSummary, ProductDetails } from './menu.js';
import { AboutPage, ContactPage, EventsPage, ExperiencePage, GalleryDialog, GalleryPage, Home } from './pages.js';
const ReservationPage = lazy(() => import('./reservation.js'));

const cartStorageKey = 'espazzio-cart-v1';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartStorageKey) || '[]');
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.key === 'string' &&
      typeof item.name === 'string' && Number.isFinite(item.price) && item.price >= 0 &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}
function Header({ path, count, openCart }) {
  const [expanded, setExpanded] = useState(false);
  function navLink([to, label]) {
    return h(Link, { key: to, to, 'aria-current': path === to ? 'page' : undefined }, label);
  }
  return h('header', { className: 'site-header' },
    h('div', { className: 'announcement' }, 'Coffee, all-day breakfast & slow afternoons'),
    h('div', { className: 'container navbar-layout' },
      h(Link, { to: '/', className: 'wordmark', 'aria-label': 'Espazzio home' }, 'Espazzio.'),
      h('nav', { className: 'desktop-nav', 'aria-label': 'Main navigation' }, routes.filter(([to]) => !['/reservation', '/cart', '/gallery'].includes(to)).map(navLink)),
      h('div', { className: 'nav-actions' },
        h(Link, { to: '/reservation', className: 'btn cafe-button nav-book', 'aria-current': path === '/reservation' ? 'page' : undefined }, 'Reserve a table'),
        h('button', { type: 'button', className: 'cart-toggle', onClick: openCart, 'aria-label': 'Open cart, ' + count + ' items' },
          h('span', { className: 'bag-icon', 'aria-hidden': 'true' }), h('span', { className: 'cart-count' }, count)),
        h('button', { type: 'button', className: 'mobile-toggle', 'aria-expanded': expanded, 'aria-controls': 'mobile-navigation',
          'aria-label': expanded ? 'Close navigation' : 'Open navigation', onClick: () => setExpanded(value => !value) }, expanded ? '×' : '☰'))),
    h('nav', { id: 'mobile-navigation', hidden: !expanded, className: 'mobile-nav', 'aria-label': 'Mobile navigation' }, routes.map(navLink)));
}

function App() {
  const [url, setUrl] = useState(location.pathname + location.search);
  const [navVersion, setNavVersion] = useState(0);
  const [items, setItems] = useState(readCart);
  const [product, setProduct] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const path = url.split('?')[0].replace(/\/$/, '') || '/';
  const count = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    function navigate() {
      setUrl(location.pathname + location.search);
      setNavVersion(value => value + 1);
      setProduct(null); setGalleryIndex(null); setDrawer(false);
    }
    function handleScroll() { setShowTop(window.scrollY > 650); }
    window.addEventListener('popstate', navigate);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('popstate', navigate);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    document.title = (routes.find(([to]) => to === path)?.[1] || 'Page unavailable') + ' | Espazzio Café';
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (navVersion) document.getElementById('main').focus({ preventScroll: true });
  }, [path, navVersion]);
  useEffect(() => {
    try { localStorage.setItem(cartStorageKey, JSON.stringify(items)); } catch { /* Cart stays usable in memory. */ }
  }, [items]);
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timeout);
  }, [toast]);

  function add(item) {
    setItems(list => list.some(entry => entry.key === item.key)
      ? list.map(entry => entry.key === item.key ? { ...entry, quantity: entry.quantity + 1 } : entry)
      : [...list, item]);
    setProduct(null);
    setToast({ message: item.name + ' added to your order.' });
  }
  function change(key, amount) {
    setItems(list => list.map(item => item.key === key ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  }
  function remove(key) {
    setItems(list => list.filter(item => item.key !== key));
    setToast({ message: 'Item removed from your order.' });
  }

  const orderProps = { items, change, remove };
  const pages = {
    '/': h(Home, { onSelect: setProduct, onGallery: setGalleryIndex }),
    '/menu': h(MenuPage, { onSelect: setProduct }),
    '/about': h(AboutPage),
    '/experience': h(ExperiencePage),
    '/gallery': h(GalleryPage, { onGallery: setGalleryIndex }),
    '/events': h(EventsPage),
    '/reservation': h(ReservationPage),
    '/contact': h(ContactPage),
    '/cart': h('div', null, h(PageIntro, { label: 'Demo order', title: 'Your order.', text: 'Review your café picks and try the demo checkout.' }),
      h('div', { className: 'container section-space cart-page' }, h(OrderSummary, orderProps)))
  };
  return h(Fragment, null,
    h('a', { href: '#main', className: 'skip-link' }, 'Skip to content'),
    h(Header, { key: navVersion, path, count, openCart: () => setDrawer(true) }),
    h('main', { id: 'main', tabIndex: -1 },
      h('div', { key: navVersion, className: 'page-content' }, h(Suspense, { fallback: h('p', { className: 'container section-space', role: 'status' }, 'Loading page…') }, Object.hasOwn(pages, path) ? pages[path] : h('div', { className: 'container section-space' },
        h('h1', null, 'Page unavailable'), h(Link, { to: '/', className: 'btn cafe-button' }, 'Back to home'))))),
    h(Footer),
    product && h(ProductDetails, { key: product.id, product, onClose: () => setProduct(null), onAdd: add }),
    galleryIndex !== null && h(GalleryDialog, { index: galleryIndex, setIndex: setGalleryIndex, close: () => setGalleryIndex(null) }),
    drawer && h(Dialog, { title: 'Your order', drawer: true, onClose: () => setDrawer(false) },
      h(OrderSummary, orderProps), h(Link, { to: '/cart', className: 'text-link mt-4' }, 'Open the order page')),
    h('div', { className: 'toast-stack', role: 'status', 'aria-live': 'polite' },
      toast && h('div', { className: 'cafe-toast' }, toast.message,
        h('button', { type: 'button', className: 'icon-button', 'aria-label': 'Dismiss notification', onClick: () => setToast(null) }, '×'))),
    showTop && h('button', { type: 'button', className: 'top-button', onClick: () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }), 'aria-label': 'Back to top' }, '↑'));
}

createRoot(document.getElementById('root')).render(h(App));

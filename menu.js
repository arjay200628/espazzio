import { useState } from 'react';
import { categories, products, pesos } from './data.js';
import { h, Dialog, Link, PageIntro, Photo } from './ui.js';

export function ProductCard({ product, onSelect }) {
  return h('article', { className: 'product-card' },
    h('button', { type: 'button', className: 'product-image', onClick: () => onSelect(product), 'aria-label': 'View ' + product.name },
      h(Photo, { name: product.photo }), product.label && h('span', { className: 'product-label' }, product.label)),
    h('div', { className: 'product-copy' },
      h('p', { className: 'eyebrow' }, product.category),
      h('div', { className: 'd-flex gap-2 justify-content-between align-items-start' },
        h('h3', null, product.name), h('strong', null, pesos(product.price))),
      h('p', null, product.description),
      h('p', { className: 'product-meta' }, [product.available ? 'Available' : 'Sold out', product.sizes.map(size => size.name).join(' / ')].filter(Boolean).join(' · ')),
      h('button', { type: 'button', className: 'text-link', onClick: () => onSelect(product) }, 'View details')));
}

export function MenuBrowser({ preview = false, onSelect }) {
  const params = new URLSearchParams(location.search);
  const categoryParam = params.get('category');
  const [category, setCategory] = useState(categories.includes(categoryParam) ? categoryParam : 'All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const choices = ['All', ...categories];
  const filtered = products.filter(product =>
    (category === 'All' || product.category === category) &&
    [product.name, product.description, product.category].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  if (sort !== 'featured') filtered.sort((a, b) => sort === 'ascending' ? a.price - b.price : b.price - a.price);
  const visible = preview ? filtered.slice(0, 3) : filtered;
  return h('div', null,
    h('div', { className: 'menu-tools row g-3' },
      h('label', { className: 'col-md' }, 'Search products', h('input', { className: 'form-control', type: 'search', placeholder: 'Try Spanish Latte', value: query, onChange: event => setQuery(event.target.value) })),
      h('label', { className: 'col-md' }, 'Category', h('select', { className: 'form-select', value: category, onChange: event => setCategory(event.target.value) }, choices.map(choice => h('option', { key: choice }, choice)))),
      h('label', { className: 'col-md' }, 'Sort by price', h('select', { className: 'form-select', value: sort, onChange: event => setSort(event.target.value) },
        h('option', { value: 'featured' }, 'Featured'), h('option', { value: 'ascending' }, 'Lowest first'), h('option', { value: 'descending' }, 'Highest first')))),
    visible.length
      ? h('div', { className: 'product-grid' }, visible.map(product => h(ProductCard, { key: product.id, product, onSelect })))
      : h('p', { className: 'empty-state', role: 'status' }, 'No products match. Try another search or category.'),
    preview && h(Link, { to: '/menu', className: 'btn cafe-button mt-4' }, 'Browse the full menu'));
}
export function MenuPage({ onSelect }) {
  return h('div', null,
    h(PageIntro, { label: 'The Espazzio menu', title: 'Find your usual.', text: 'Coffee, all-day plates, and something sweet. Products, prices, and availability are illustrative.' }),
    h('section', { className: 'container section-space', 'aria-label': 'Browse products' }, h(MenuBrowser, { onSelect })));
}

export function ProductDetails({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product.sizes[0]?.name || '');
  const [temperature, setTemperature] = useState(product.temperatures[0] || '');
  const [note, setNote] = useState('');
  const price = product.price + (product.sizes.find(option => option.name === size)?.extra || 0);
  function submit(event) {
    event.preventDefault();
    if (!product.available) return;
    const instructions = note.trim();
    onAdd({ key: JSON.stringify([product.id, size, temperature, instructions]), id: product.id, name: product.name,
      price, size, temperature, instructions, quantity: 1 });
  }
  return h(Dialog, { title: product.name, onClose },
    h(Photo, { name: product.photo, className: 'detail-photo' }),
    h('p', { className: 'eyebrow mt-3' }, product.category + (product.label ? ' · ' + product.label : '')),
    h('p', null, product.description),
    h('form', { onSubmit: submit },
      product.available && h('div', { className: 'row g-3 mb-3' },
        product.sizes.length > 0 && h('label', { className: 'col-sm-6' }, 'Size',
          h('select', { className: 'form-select', value: size, onChange: event => setSize(event.target.value) },
            product.sizes.map(option => h('option', { key: option.name, value: option.name }, option.name + (option.extra ? ' +' + pesos(option.extra) : ''))))),
        product.temperatures.length > 0 && h('label', { className: 'col-sm-6' }, 'Temperature',
          h('select', { className: 'form-select', value: temperature, onChange: event => setTemperature(event.target.value) },
            product.temperatures.map(option => h('option', { key: option }, option)))),
        h('label', { className: 'col-12' }, 'Special instructions', h('textarea', { className: 'form-control', rows: 2, maxLength: 160, value: note, onChange: event => setNote(event.target.value) }))),
      h('button', { className: 'btn cafe-button w-100', disabled: !product.available }, product.available ? 'Add to order · ' + pesos(price) : 'Currently sold out')));
}

export function OrderSummary({ items, change, remove, onNavigate }) {
  const [preview, setPreview] = useState(false);
  const [complete, setComplete] = useState(false);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!items.length) return h('div', { className: 'empty-state' }, h('p', null, 'Your cart is empty.'), h(Link, { to: '/menu', onClick: onNavigate, className: 'btn cafe-button' }, 'Find something on the menu'));
  if (complete) return h('div', { className: 'empty-state', role: 'status' },
    h('h3', null, 'Demo checkout complete'), h('p', null, 'Your preview was completed locally. No payment or order was sent.'),
    h('button', { type: 'button', className: 'btn cafe-button', onClick: () => { setComplete(false); setPreview(false); } }, 'Return to cart'));
  return h('div', { className: 'order-summary' },
    preview && h('h3', null, 'Review your order'),
    h('ul', { className: 'list-unstyled' }, items.map(item => h('li', { className: 'order-item', key: item.key },
      h('div', null, h('h3', null, item.name), h('p', null, [item.size, item.temperature].filter(Boolean).join(' · ')),
        item.instructions && h('p', null, 'Note: ' + item.instructions),
        h('strong', null, pesos(item.price * item.quantity))),
      preview ? h('span', null, 'Qty ' + item.quantity) : h('div', { className: 'quantity' },
        h('button', { type: 'button', disabled: item.quantity === 1, 'aria-label': 'Decrease ' + item.name, onClick: () => change(item.key, -1) }, '−'),
        h('span', null, item.quantity),
        h('button', { type: 'button', 'aria-label': 'Increase ' + item.name, onClick: () => change(item.key, 1) }, '+'),
        h('button', { type: 'button', className: 'text-link remove', 'aria-label': 'Remove ' + item.name, onClick: () => remove(item.key) }, 'Remove'))))),
    h('dl', { className: 'totals' }, h('dt', null, 'Subtotal'), h('dd', null, pesos(total)), h('dt', null, 'Total'), h('dd', null, pesos(total))),
    h('p', { className: 'muted' }, 'Demonstration only. No payment is collected.'),
    h('button', { type: 'button', className: 'btn cafe-button w-100', onClick: () => preview ? setComplete(true) : setPreview(true) }, preview ? 'Simulate checkout' : 'Preview order'),
    preview && h('button', { type: 'button', className: 'text-link mt-3', onClick: () => setPreview(false) }, 'Edit cart'));
}

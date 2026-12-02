import { useState } from 'react';
import { categories, products, pesos } from '../data/products.js';
import { h, Link, Photo } from './ui.js';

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

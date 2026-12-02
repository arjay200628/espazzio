import { useState } from 'react';
import { pesos } from '../data/products.js';
import { h, Link } from './ui.js';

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

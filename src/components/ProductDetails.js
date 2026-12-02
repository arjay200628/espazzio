import { useState } from 'react';
import { pesos } from '../data/products.js';
import { h, Dialog, Photo } from './ui.js';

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

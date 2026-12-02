import { h, PageIntro } from '../components/ui.js';
import { OrderSummary } from '../components/OrderSummary.js';

export function CartPage(props) {
  return h('div', null, h(PageIntro, { label: 'Demo order', title: 'Your order.', text: 'Review your café picks and try the demo checkout.' }),
      h('div', { className: 'container section-space cart-page' }, h(OrderSummary, props)));
}

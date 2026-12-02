export const categories = [
  'Signature Coffee', 'Hot Coffee', 'Iced Coffee', 'Non-Coffee Drinks', 'Refreshers',
  'All-Day Breakfast', 'Rice Meals', 'Pasta', 'Sandwiches', 'Waffles', 'Pastries and Desserts'
];

const entries = [
  ['espazzio-latte', 'Espazzio Latte', 165, 0, 'iced', 'Espresso with silky milk and a mellow vanilla finish.', 'Signature', 'Hot/Iced'],
  ['spanish-latte', 'Spanish Latte', 175, 0, 'latte', 'A double espresso softened with condensed milk.', 'Bestseller', 'Hot/Iced'],
  ['cappuccino', 'Classic Cappuccino', 145, 1, 'latte', 'Espresso crowned with a thick layer of milk foam.', '', 'Hot'],
  ['iced-mocha', 'Iced Mocha', 170, 2, 'iced', 'Espresso, dark chocolate and fresh milk over ice.', '', 'Iced'],
  ['matcha', 'Matcha Latte', 175, 3, 'tea', 'Earthy matcha whisked with creamy milk.', '', 'Hot/Iced'],
  ['peach-ade', 'Honey Peach Ade', 145, 4, 'peach', 'Peach, honey and sparkling soda over ice.', 'Bestseller', 'Iced'],
  ['breakfast-plate', 'Espazzio Breakfast Plate', 235, 5, 'breakfast', 'A hearty plate with eggs, toast and breakfast sides.', 'Bestseller'],
  ['garlic-rice', 'House Garlic Fried Rice', 215, 6, 'rice', 'Garlic fried rice tossed with vegetables and egg.'],
  ['tomato-pasta', 'Tomato Basil Pasta', 220, 7, 'pasta', 'Pasta tossed with tomatoes, basil and shaved parmesan.'],
  ['cheese-toastie', 'Three-Cheese Toastie', 175, 8, 'sandwich', 'Melted cheeses tucked into crisp, buttered bread.'],
  ['honey-waffle', 'Honey Butter Waffle', 160, 9, 'waffle', 'Golden waffle with whipped butter and a drizzle of honey.'],
  ['brownie', 'Dark Chocolate Brownie', 115, 10, 'dessert', 'A rich chocolate square with a soft center.'],
  ['croissant', 'Butter Croissant', 105, 10, 'pastry', 'Light, flaky layers with a golden crust.', '', '', false]
];

export const products = entries.map(([id, name, price, category, photo, description, label, temperature, available = true]) => ({
  id, name, price, category: categories[category], photo, description, label, available,
  temperatures: temperature ? temperature.split('/') : [],
  sizes: temperature ? [{ name: 'Regular', extra: 0 }, { name: 'Large', extra: 25 }] : []
}));

export const pesos = amount => new Intl.NumberFormat('en-PH', {
  style: 'currency', currency: 'PHP', maximumFractionDigits: 0
}).format(amount);

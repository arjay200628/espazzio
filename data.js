export const facebook = 'https://www.facebook.com/p/Espazzio-61576575276889/';
export const photos = {
  hero: ['1501339847302-ac426a4a7cbb', 'Pendant lamps and an illuminated café sign'],
  cafe: ['1554118811-1e0d58224f24', 'Sunlit café with plants and wood furniture'],
  pour: ['1442512595331-e89e73853f31', 'Fresh coffee being prepared'],
  latte: ['1541167760496-1628856ab772', 'Coffee with latte art'],
  iced: ['1461023058943-07fcbe16d735', 'Iced coffee in a glass'],
  peach: ['1544145945-f90425340c7e', 'A chilled fruit drink'],
  tea: ['1515823064-d6e0c04616a7', 'A creamy green drink'],
  breakfast: ['1533089860892-a7c6f0a88666', 'Breakfast served at the table'],
  rice: ['1603133872878-684f208fb84b', 'A plate of fried rice'],
  pasta: ['1621996346565-e3dbc646d9a9', 'Pasta on a plate'],
  sandwich: ['1528735602780-2552fd46c7af', 'Toasted sandwich'],
  waffle: ['1562376552-0d160a2f238d', 'Waffles on a plate'],
  dessert: ['1606313564200-e75d5e30476c', 'Chocolate brownies'],
  pastry: ['1555507036-ab1f4038808a', 'Fresh baked pastries'],
  friends: ['1521017432531-fbd92d768814', 'A relaxed café gathering space'],
  team: ['1525610553991-2bede1a236e2', 'A welcoming café counter']
};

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

export const experiences = [
  ['Quiet study sessions', 'cafe', 'Bring your notes and settle in with a warm drink and a table to spread out.'],
  ['Remote working', 'team', 'Make a morning of your next project with a notebook, laptop and something freshly brewed.'],
  ['Cozy catch-ups', 'friends', 'Order something to share and make time for the friends you have been meaning to see.'],
  ['Solo coffee breaks', 'pour', 'Take a seat with a cup of coffee and a few minutes to yourself.'],
  ['Family gatherings', 'breakfast', 'Find something for everyone, from savory breakfast plates to a sweet finish.'],
  ['Afternoon coffee and desserts', 'dessert', 'Pair a slow afternoon with coffee and a bite of chocolate.']
];
export const events = [
  ['Acoustic Afternoons', 'Sample Friday event', 'friends', 'A relaxed set of acoustic covers over coffee.'],
  ['Coffee Tasting Table', 'Sample Saturday event', 'pour', 'Taste two coffee styles and compare what you notice in each cup.'],
  ['Honey Peach Season', 'Sample seasonal drink', 'peach', 'A bright honey peach refresher for warm afternoons.'],
  ['Study Break Special', 'Sample student promotion', 'latte', 'A coffee-and-pastry pairing for a break between classes.'],
  ['Weekend Waffles', 'Sample weekend special', 'waffle', 'A golden waffle and coffee pairing for slow mornings.'],
  ['Sunday Community Table', 'Sample community gathering', 'cafe', 'A shared table for meeting neighbors over coffee.']
];
export const gallery = ['cafe', 'latte', 'breakfast', 'pour', 'friends', 'dessert'];
export const team = [['Mara Reyes', 'Café Lead'], ['Nico Santos', 'Barista'], ['Bea Cruz', 'Kitchen Lead']];
export const faqs = [
  ['Is this the official Espazzio menu?', 'The products, prices, and availability are sample data for this student redesign.'],
  ['Can I place an order or pay through this site?', 'You can customize drinks and preview your cart. The order flow is a simulation.'],
  ['Can I book a real table?', 'The reservation form demonstrates validation and confirmation. For actual inquiries, contact Espazzio through Facebook.'],
  ['Where can I check current hours?', 'Check Espazzio on Facebook for current hours, exact location, and announcements.']
];
export const pesos = amount => new Intl.NumberFormat('en-PH', {
  style: 'currency', currency: 'PHP', maximumFractionDigits: 0
}).format(amount);

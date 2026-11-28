export const categories = [
  { name: 'Cakes', detail: 'Celebrations and little rituals', image: '/cakes-category.webp' },
  { name: 'Pastries', detail: 'Flaky, golden, still warm', image: '/pastries-category.png' },
  { name: 'Cookies and Desserts', detail: 'A sweet something for later', image: '/cookies-category.webp' },
  { name: 'Small Chops', detail: 'Party plates, bite by bite', image: '/small-chops-category.webp' },
  { name: 'Gift Boxes', detail: 'Thoughtful things to share', image: '/gift-boxes-category.webp' },
];

export const products = [
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'Celebration cake',
    description: 'Dark cocoa sponge layered with silky chocolate frosting and finished under a glossy ganache drip.',
    price: 38000,
    image: '/chocolate-cake.webp',
    imageAlt: 'Chocolate celebration cake with chocolate frosting and ganache',
    tag: 'Bestseller',
  },
  {
    id: 'doughnut',
    name: 'Doughnut',
    category: 'Pastries',
    description: 'Pillowy, sugar-dusted, and hiding a rich chocolate centre.',
    price: 2500,
    image: '/doughnut.webp',
    imageAlt: 'Sugar-dusted doughnuts filled with chocolate cream',
    tag: 'Morning favourite',
  },
];

export const testimonials = [
  {
    quote: 'The cake felt like the centrepiece of the whole celebration. Every detail was lovely, and not a crumb was left.',
    name: 'Esther B.',
  },
  {
    quote: 'I stopped in for one croissant and left with a box. The layers are impossibly light and the staff are so kind.',
    name: 'Ani C.',
  },
  {
    quote: 'Our small-chops table disappeared before the speeches were done. We are already planning the next order.',
    name: 'Ada M.',
  },
];

export const formatPrice = (amount) => `₦${new Intl.NumberFormat('en-NG').format(amount)}`;

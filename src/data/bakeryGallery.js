import { menuProducts } from './menuProducts.js';

export const galleryCategories = [
  { id: 'all', label: 'All moments' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'cookies-desserts', label: 'Cookies & Desserts' },
  { id: 'small-chops', label: 'Small Chops' },
  { id: 'gift-boxes', label: 'Gift Boxes' },
];

const categoryIds = {
  Cakes: 'cakes',
  Pastries: 'pastries',
  'Cookies and Desserts': 'cookies-desserts',
  'Small Chops': 'small-chops',
  'Gift Boxes': 'gift-boxes',
};


const photoShapes = {
  'chocolate-cake': 'square',
  'meat-pie': 'square',
  'egg-roll': 'square',
  parfait: 'square',
  'vanilla-ice-cream': 'square',
  'strawberry-ice-cream': 'square',
  'chicken-shawarma': 'square',
  'beef-shawarma': 'square',
  'pastry-box': 'square',
};

export const bakeryGallery = menuProducts.map((product) => ({
  id: product.id,
  title: product.name,
  category: categoryIds[product.category] ?? 'all',
  image: product.image,
  alt: product.imageAlt,
  note: product.description,
  shape: photoShapes[product.id] ?? 'portrait',
}));

export const bakeryGalleryVideos = [
  {
    id: 'gallery-video-1',
    title: 'A moment from the kitchen',
    category: 'all',
    video: '/media/gallery-video-1.mp4',
    note: 'A little look behind the scenes.',
    shape: 'landscape',
  },
  {
    id: 'gallery-video-2',
    title: 'More from the kitchen',
    category: 'all',
    video: '/media/gallery-video-2.mp4',
    note: 'Made with care, from our kitchen.',
    shape: 'landscape',
  },
];

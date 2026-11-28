import { menuProducts } from '../data/menuProducts.js';


export async function getMenuProducts() {
  return menuProducts.map((product) => ({ ...product }));
}

export async function getMenuProductById(productId) {
  return menuProducts.find((product) => product.id === productId) ?? null;
}

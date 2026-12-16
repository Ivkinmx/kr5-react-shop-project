import productsData from '../data/products.json';

export async function fetchProducts() {
  return productsData;
}

const BASE_URL = import.meta.env.BASE_URL;

export async function fetchProducts() {
  // Если файл лежит в public/data/products.json:
  const response = await fetch(`${BASE_URL}data/products.json`);
  // Если файл лежит прямо в public/products.json — используй: `${BASE_URL}products.json`

  if (!response.ok) {
    throw new Error(`Ошибка загрузки товаров: ${response.status}`);
  }
  return response.json();
}
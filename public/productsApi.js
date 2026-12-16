const PRODUCTS_URL = '/products.json';

export async function fetchProducts() {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Ошибка загрузки товаров: ${response.status}`);
  }

  const data = await response.json();
  return data;
}
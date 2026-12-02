import type { Product } from '../data/products';
type ApiProduct = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
  stock: number;
};
type ProductsResponse = {
  products: ApiProduct[];
};
export const PRODUCTS_URL =
  'https://dummyjson.com/products/category/' +
  'smartphones?limit=6';

export async function fetchProducts(
  signal: AbortSignal
): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL, { signal });
  if (!response.ok) {
    throw new Error('상품 요청 실패');
  }
  const data: ProductsResponse = await response.json();
  return data.products.map((item) => ({
  id: item.id,
  title: item.title,
  price: item.price,
  imageurl: item.thumbnail,
  description: item.description,
  inStock: item.stock > 0,
}));
}
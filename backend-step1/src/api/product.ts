import type { Product } from '../products';
import { supabase } from '../lib/supabase';

export async function fetchProducts(
  signal: AbortSignal
): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('id, title, price, image_url, description, in_stock')
    .order('id')
    .abortSignal(signal);

  if (error) {
    throw error;
  }

  return data.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    imageurl: item.image_url,
    description: item.description,
    inStock: item.in_stock,
  }));
}
import ProductCard from '../components/ProductCard';
import type { Product } from '../products';
type ProductListProps = {
  products: Product[];
  searchTerm: string;
  onAddToCart: (product: Product) => void;
};
export default function ProductList({
  products, 
  searchTerm, 
  onAddToCart,
}: ProductListProps) {
  const visibleProducts = products.filter(
    (product) => product.title.includes(searchTerm)
  );
 return (
  <main className="page">
    <h1>오늘의 추천 상품</h1>
    {visibleProducts.length === 0 ? (
      <p>검색 결과가 없습니다.</p>
    ) : (
      <section className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id}
            product={product}
            onAddToCart={onAddToCart} />
        ))}
      </section>
    )}
  </main>
 );
}
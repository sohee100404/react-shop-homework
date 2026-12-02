import { Routes, Route, useNavigate,} from 'react-router';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/NotFound';
import "./App.css";
import Header from "./Header";
import { useEffect, useState } from 'react';
import { fetchProducts } from './api/product';
import type { CartItem } from "./types/cart";
import type { Product } from './products';

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
    useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchProducts(controller.signal);
        if (!controller.signal.aborted) {
          setProducts(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('상품을 불러오지 못했습니다.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryKey]);
  const navigate = useNavigate();
  function handleSearch(keyword: string) {
  setSearchTerm(keyword);
  navigate('/');
}

  function handleAddToCart(product: Product) {
  if (!product.inStock) return;

  setCart((prev) => {
    const existingItem = prev.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      return prev.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prev, { product, quantity: 1 }];
  });
}
  const cartCount = cart.reduce(
  (sum, item) => sum + item.quantity,
  0
);

const cartTotal = cart.reduce(
  (sum, item) =>
    sum + item.product.price * item.quantity,
  0
);
  return (
    <>
      <Header
      onSearch={handleSearch}
      cart={cart}
      cartCount={cartCount}
      cartTotal={cartTotal}
      />    
      {isLoading ? (
  <main className="page" role="status">
    상품을 불러오는 중입니다.
  </main>
) : error ? (
  <main className="page" role="alert">
    <p>{error}</p>
    <button
      type="button"
      className="retry-button"
      onClick={() => setRetryKey((prev) => prev + 1)}
    >
      다시 시도
    </button>
  </main>
) : (
      <Routes>
  <Route path="/" element={
    <ProductList 
    products={products}
    searchTerm={searchTerm}
    onAddToCart={handleAddToCart} />
  } />
  <Route path="/products/:productId" element={
    <ProductDetail
      products={products}
      onAddToCart={handleAddToCart} />
  } />
  <Route path="*" element={<NotFound />} />
</Routes>
      )}
    </>
  );
}

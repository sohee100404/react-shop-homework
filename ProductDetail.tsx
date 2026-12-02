import { Link, useParams } from 'react-router';
import type { Product } from '../products';
import { formatPrice } from '../utils/formatPrice';
type ProductDetailProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
};

export default function ProductDetail({
  products,
  onAddToCart,
}: ProductDetailProps) {
  const { productId } = useParams();
  const product = products.find(
    (item) => String(item.id) === productId
  );
    if (!product) {
    return (
      <main className="page">
        <h1>상품을 찾을 수 없습니다.</h1>
        <Link to="/">상품 목록으로</Link>
      </main>
    );
  }
  return (
  <main className="page">
    <Link to="/">상품 목록으로</Link>
    <article className="product-detail">
      <img className="detail-image"
        src={product.imageurl} alt={product.title} />
      <div className="detail-content">
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="price">
          {formatPrice(product.price)}
        </p>
        <p>{product.inStock ? '구매 가능' : '품절'}</p>
        <button
        className="add-button"
  
        type="button"
        disabled={!product.inStock}
        onClick={() => onAddToCart(product)}>
            {product.inStock ? '장바구니 담기' : '품절'}
            </button>
            </div>
            </article>
            </main>
  );
}
import type { Product } from "../products";
import { Link } from "react-router";
import { formatPrice } from '../utils/formatPrice';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const { title, price, imageurl, inStock 
  } = product;

  return (
        <article className="product-card">
        <Link className="product-link" to={`/products/${product.id}`}>
         <img src={imageurl} alt={title} />
         <div className="product-info">
            <h2>{title}</h2>
            <p className="price">{formatPrice(price)}</p>
            </div>
        </Link>
        <p>{inStock ? '구매 가능' : '품절'}</p>
        <button
        className="add-button"
        disabled={!inStock}
        type="button"
        onClick={() => onAddToCart(product)}
  >
    {inStock ? '장바구니 담기' : '품절'}
  </button>
</article>
    );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const go = () => navigate(`/products/${product._id}`);

  return (
    <div className="card">
      <div className="card-img" onClick={go}>
        {product.badge && <span className="badge">{product.badge}</span>}
        {product.image && !imgError ? (
          <img src={product.image} alt={product.name} onError={() => setImgError(true)} />
        ) : (
          <span className="placeholder">{product.brand}</span>
        )}
      </div>
      <div className="card-body">
        <div className="card-brand">{product.brand} / {product.color}</div>
        <div className="card-name" onClick={go}>{product.name}</div>
        <div className="card-meta">
          {product.weight} · {product.sensor} · {product.connectivity}
        </div>
        <div className="card-meta">★ {product.rating} ({product.reviews})</div>
        <div className="card-foot">
          <span className="price">₱{product.price.toLocaleString()}</span>
          <button className="btn btn-sm" onClick={() => addToCart(product)}>
            Add to Cart +
          </button>
        </div>
      </div>
    </div>
  );
}
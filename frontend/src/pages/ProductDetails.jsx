import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useCart } from "../CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <div className="container"><p className="muted">Loading...</p></div>;

  const buyNow = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  return (
    <div className="container">
      <p className="muted" style={{ marginTop: 24 }}>
        <Link to="/">Home</Link> / <Link to="/products">Gaming mice</Link> / {product.brand} {product.name}
      </p>

      <div className="details">
        <div className="details-img">
          {product.image && !imgError ? (
            <img src={product.image} alt={product.name} onError={() => setImgError(true)} />
          ) : (
            <span className="placeholder">{product.brand}</span>
          )}
        </div>

        <div>
          <div className="card-brand">{product.brand}</div>
          {product.badge && <span className="badge" style={{ position: "static" }}>{product.badge}</span>}
          <h1>{product.brand} {product.name}</h1>
          <p className="muted">Control, without compromise.</p>
          <p className="muted">★ {product.rating} / {product.reviews} reviews</p>
          <div className="price">₱{product.price.toLocaleString()}</div>
          <p className="muted">
            An ultralight, symmetrical shape. A flawless optical sensor.
          </p>
          <div className="stock">
            {product.stock > 0 ? "● In stock · Ready to ship" : "Out of stock"}
          </div>

          <div className="row">
            <div>
              <div className="muted">Color: {product.color}</div>
            </div>
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <div className="row">
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => addToCart(product, qty)}>
              Add to Cart +
            </button>
            <button className="btn" style={{ flex: 1 }} onClick={buyNow}>
              Buy Now ↗
            </button>
          </div>
          <p className="muted">✓ 30-day returns ✓ 2 year manufacturer warranty</p>
        </div>
      </div>

      <div className="specs">
        <div><small>Sensor</small>{product.sensor}</div>
        <div><small>Weight</small>{product.weight}</div>
        <div><small>Connectivity</small>{product.connectivity}</div>
        <div><small>Mouse type</small>{product.mouseType}</div>
        <div><small>Stock</small>{product.stock}</div>
      </div>
    </div>
  );
}
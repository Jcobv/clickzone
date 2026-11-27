import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Cart() {
  const { items, updateQty, removeFromCart, count, subtotal } = useCart();
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [msg, setMsg] = useState("");

  const applyCode = () => {
    if (code.trim().toUpperCase() === "CLICK10") {
      setDiscount(subtotal * 0.1);
      setMsg("10% discount applied");
    } else {
      setDiscount(0);
      setMsg("Invalid code");
    }
  };

  const total = subtotal - discount;

  return (
    <div className="container">
      <h1 className="page-title">Your next advantage.</h1>
      <p className="muted">Your cart · {count} items</p>

      {items.length === 0 ? (
        <p style={{ marginTop: 24 }}>
          Your cart is empty. <Link to="/products" className="muted">Continue Shopping</Link>
        </p>
      ) : (
        <div className="cart-grid">
          <div>
            {items.map(({ product, qty }) => (
              <div className="cart-item" key={product._id}>
                <div className="cart-thumb placeholder" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {product.brand}
                </div>
                <div>
                  <div className="card-brand">{product.brand}</div>
                  <strong>{product.name}</strong>
                  <div className="muted">Color: {product.color} / {product.connectivity}</div>
                  <div>₱{product.price.toLocaleString()}</div>
                  <button className="link-btn" onClick={() => removeFromCart(product._id)}>Remove</button>
                </div>
                <div className="qty">
                  <button onClick={() => updateQty(product._id, qty - 1)}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => updateQty(product._id, qty + 1)}>+</button>
                </div>
                <div className="price">₱{(product.price * qty).toLocaleString()}</div>
              </div>
            ))}
            <p style={{ marginTop: 20 }}>
              <Link to="/products" className="muted">← Continue Shopping</Link>
            </p>
          </div>

          <div className="summary">
            <h3>Order summary</h3>
            <div className="summary-row"><span>Subtotal ({count} items)</span><span>₱{subtotal.toLocaleString()}</span></div>
            {discount > 0 && (
              <div className="summary-row"><span>Discount</span><span>-₱{discount.toLocaleString()}</span></div>
            )}
            <div className="summary-row"><span>Shipping</span><span>Free</span></div>
            <div className="summary-row"><span>Taxes</span><span className="muted">Calculated at checkout</span></div>
            <div className="summary-row summary-total"><span>Total</span><span>₱{total.toLocaleString()}</span></div>

            <div className="row">
              <input placeholder="Discount code (try CLICK10)" value={code} onChange={(e) => setCode(e.target.value)} />
              <button className="btn" onClick={applyCode}>Apply</button>
            </div>
            {msg && <div className="msg">{msg}</div>}

            <button className="btn btn-primary btn-block" onClick={() => alert("Checkout is not part of this activity.")}>
              Proceed to Checkout ↗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
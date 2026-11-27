import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data.slice(0, 3)));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">The edge is in the details</div>
            <h1>Precision Meets Performance</h1>
            <p className="muted">
              Elite gaming mice. Zero compromises.<br />
              Find your edge with ATK, Pulsar, and Logitech.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop Now ↗</Link>
              <Link to="/products" className="muted">Find your perfect fit →</Link>
            </div>
            <div className="hero-stats">
              <div><strong>53g</strong><span className="muted">ultralight design</span></div>
              <div><strong>26K</strong><span className="muted">optical precision</span></div>
            </div>
          </div>
          <div className="hero-img">
            <img src="/images/hero.jpg" alt="Pulsar X2V2" />
          </div>
        </div>
      </section>

      <div className="container">
        <div className="brands">
          <span>ATK</span>
          <span>pulsar</span>
          <span>logitech G</span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">The community favorites</div>
              <h2>Proven in the clutch.</h2>
            </div>
            <Link to="/products" className="muted">View all products ↗</Link>
          </div>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="features">
          <div><strong>Tracked, fast delivery</strong><p className="muted">Free shipping over $75</p></div>
          <div><strong>Gear you can trust</strong><p className="muted">100% authentic products</p></div>
          <div><strong>Find your perfect fit</strong><p className="muted">30-day easy returns</p></div>
        </div>
      </div>
    </>
  );
}
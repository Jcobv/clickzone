import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  const allBrands = [...new Set(products.map((p) => p.brand))];

  const toggleBrand = (b) => {
    setBrands((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
  };

  let list = products.filter(
    (p) => brands.length === 0 || brands.includes(p.brand)
  );

  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

  return (
    <div className="container">
      <h1 className="page-title">Explore Gaming Mice.</h1>
      <p className="muted">Your grip. Your game. Find the mouse that moves with you.</p>

      <div className="catalog">
        <aside className="filters">
          <h3>Filters</h3>
          <div className="filter-group">
            <strong>Brand</strong>
            {allBrands.map((b) => (
              <label key={b}>
                <input
                  type="checkbox"
                  checked={brands.includes(b)}
                  onChange={() => toggleBrand(b)}
                />
                {b} ({products.filter((p) => p.brand === b).length})
              </label>
            ))}
          </div>
        </aside>

        <div>
          <div className="toolbar">
            <span>{list.length} products</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Sort by: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
          <div className="grid">
            {list.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
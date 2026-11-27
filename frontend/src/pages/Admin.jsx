import { useEffect, useState } from "react";
import api from "../api";

const empty = {
  name: "",
  brand: "",
  color: "Black",
  price: "",
  weight: "",
  sensor: "",
  stock: 10,
};

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = () => api.get("/products").then((res) => setProducts(res.data));

  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editId) {
        await api.put(`/products/${editId}`, data);
        setMsg("Product updated");
      } else {
        await api.post("/products", data);
        setMsg("Product created");
      }
      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setMsg("Error: " + (err.response?.data?.message || err.message));
    }
  };

  const edit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name,
      brand: p.brand,
      color: p.color,
      price: p.price,
      weight: p.weight,
      sensor: p.sensor,
      stock: p.stock,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    setMsg("Product deleted");
    load();
  };

  const cancel = () => {
    setEditId(null);
    setForm(empty);
  };

  return (
    <div className="container">
      <h1 className="page-title">Admin: Manage Products</h1>
      <p className="muted">Create, read, update, and delete products in MongoDB.</p>

      {msg && <div className="msg">{msg}</div>}

      <form className="admin-form" onSubmit={submit}>
        <h3 style={{ marginBottom: 12 }}>{editId ? "Edit product" : "Add new product"}</h3>
        <div className="form-grid">
          <input name="name" placeholder="Name" value={form.name} onChange={change} required />
          <select name="brand" value={form.brand} onChange={change} required>
            <option value="">Select brand</option>
            <option>ATK</option>
            <option>Pulsar</option>
            <option>Logitech</option>
          </select>
          <select name="color" value={form.color} onChange={change}>
            <option>Black</option>
            <option>White</option>
          </select>
          <input name="price" type="number" placeholder="Price (PHP)" value={form.price} onChange={change} required />
          <input name="weight" placeholder="Weight (e.g. 53g)" value={form.weight} onChange={change} />
          <input name="sensor" placeholder="Sensor" value={form.sensor} onChange={change} />
          <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={change} />
        </div>
        <div className="actions">
          <button className="btn btn-primary" type="submit">
            {editId ? "Update Product" : "Create Product"}
          </button>
          {editId && (
            <button className="btn" type="button" onClick={cancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Brand</th>
            <th>Color</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.brand}</td>
              <td>{p.color}</td>
              <td>₱{p.price.toLocaleString()}</td>
              <td>{p.stock}</td>
              <td>
                <div className="actions">
                  <button className="btn btn-sm" onClick={() => edit(p)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => remove(p._id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
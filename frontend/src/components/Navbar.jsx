import { Link, NavLink } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();

  return (
    <>
      <div className="topbar">BUILT FOR YOUR NEXT WIN. FREE SHIPPING ON ORDERS ₱4,000+</div>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="logo">CLICKZONE</Link>
          <nav className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          </nav>
          <div className="nav-right">
            {user ? (
              <>
                <span className="nav-user">Hi, {user.name}</span>
                <a href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
            <Link to="/cart" className="cart-link">
              Cart <span className="cart-badge">{count}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
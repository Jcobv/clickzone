import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API = "http://localhost:5000/api/auth";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message || "Something went wrong");
      login(data);
      navigate(data.role === "admin" ? "/admin" : "/");
    } catch {
      setError("Cannot reach the server");
    }
  };

  return (
    <div className="container auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <p className="auth-eyebrow">WELCOME TO CLICKZONE</p>
        <h1>{mode === "login" ? "Log in" : "Create account"}</h1>

        {mode === "register" && (
          <input name="name" placeholder="Name" value={form.name} onChange={change} />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-btn">
          {mode === "login" ? "Log in" : "Register"}
        </button>

        <p className="auth-switch">
          {mode === "login" ? "No account yet? " : "Already have an account? "}
          <span onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Register" : "Log in"}
          </span>
        </p>
      </form>
    </div>
  );
}
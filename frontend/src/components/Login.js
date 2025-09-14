import React, { useState } from "react";
import API from "../api";
import { saveAuth } from "../utils/auth";
import { toast } from "react-toastify";
import { FaUser, FaLock } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import logo from "../assets/logo.png"; // coloca tu logo en src/assets/logo.png

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { username, password });
      saveAuth(res.data.token, res.data.user);
      toast.success("¡Bienvenido!");
      onLogin(res.data.user);
      window.location.href = "/app";
    } catch (err) {
      toast.error(err?.response?.data?.msg || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <img src={logo} alt="Logo" className="login-logo" />
          <h2>Sistema de Inventario</h2>
          <p>Accede a tu cuenta para continuar</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}

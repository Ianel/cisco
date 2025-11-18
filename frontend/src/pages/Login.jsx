// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import logo from "../assets/logo-cisco.png";
import axios from "axios";
import { API_URL } from "../constants/urls";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (event) => {
        event.preventDefault();

      axios.post(`${API_URL}/auth/login`, { 
        email,
        password
      })
        .then((res) => res.data)
        .then((data) => {
          if (data.success) {
            localStorage.setItem("token", JSON.stringify(data.data));
            navigate("/dashboard");
          }
        })
    
    };

  return (
    <div className="login-wrapper">
      <div className="login-card card">
        <div className="login-top">
          <img src={logo} alt="logo" />
          <div className="texts">
            <div className="t1">Circonscription Scolaire de Mahajanga I</div>
            <div className="t2">Portail de gestion du personnel</div>
          </div>
        </div>

        <h2
          style={{ color: "var(--blue-main)", marginBottom: 12, fontSize: 20 }}
        >
          Connexion
        </h2>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div
            id="login-error"
            className="small"
            style={{ color: "#C62828", opacity: 0, transition: "opacity .25s" }}
          />

          <div className="form-actions">
            <button className="btn" type="submit">
              Se connecter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

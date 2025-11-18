import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo-cisco.png";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const styles = {
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#FDE68A", // jaune clair scolaire
      color: "#4B3832", // brun foncé
      padding: "10px 30px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
    brand: {
      display: "flex",
      alignItems: "center",
    },
    logo: {
      height: "60px",
      marginRight: "15px",
    },
    titles: {
      lineHeight: 1.2,
    },
    top: {
      fontSize: "14px",
      fontWeight: "bold",
      textTransform: "uppercase",
      color: "#FBBF24", // accent doré plus visible
    },
    main: {
      fontSize: "18px",
      fontWeight: "600",
    },
    navlinks: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    navItem: {
      color: "#4B3832",
      textDecoration: "none",
      fontWeight: "500",
      transition: "color 0.3s",
    },
    navItemActive: {
      color: "#FBBF24", // actif doré
    },
    logoutBtn: {
      backgroundColor: "#EF4444",
      border: "none",
      color: "white",
      padding: "8px 14px",
      borderRadius: "5px",
      cursor: "pointer",
      transition: "background 0.3s",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.brand}>
        <img src={logo} alt="logo CISCO" style={styles.logo} />
        <div style={styles.titles}>
          <div style={styles.top}>MEN</div>
          <div style={styles.main}>Circonscription Scolaire de Mahajanga I</div>
        </div>
      </div>

      <nav style={styles.navlinks}>
        <NavLink
          to="/"
          end
          style={({ isActive }) =>
            isActive
              ? { ...styles.navItem, ...styles.navItemActive }
              : styles.navItem
          }
        >
          Accueil
        </NavLink>
        <NavLink
          to="/dashboard"
          style={({ isActive }) =>
            isActive
              ? { ...styles.navItem, ...styles.navItemActive }
              : styles.navItem
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/personnels"
          style={({ isActive }) =>
            isActive
              ? { ...styles.navItem, ...styles.navItemActive }
              : styles.navItem
          }
        >
          Personnel
        </NavLink>
        <NavLink
          to="/conges"
          style={({ isActive }) =>
            isActive
              ? { ...styles.navItem, ...styles.navItemActive }
              : styles.navItem
          }
        >
          Congés
        </NavLink>
        <NavLink
          to="/apropos"
          style={({ isActive }) =>
            isActive
              ? { ...styles.navItem, ...styles.navItemActive }
              : styles.navItem
          }
        >
          À propos
        </NavLink>
        <button
          onClick={handleLogout}
          style={styles.logoutBtn}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#B91C1C")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#EF4444")}
        >
          Déconnexion
        </button>
      </nav>
    </header>
  );
}

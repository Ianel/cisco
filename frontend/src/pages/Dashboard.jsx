import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaUsers, FaUserTie, FaChartPie } from "react-icons/fa";
import { API_URL } from "../constants/urls";
import { getToken } from "../helpers/token";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [totalFonctions, setTotalFonctions] = useState({});
  const [services, setServices] = useState([]);
  const token = getToken();

  useEffect(() => {
    axios
      .get(`${API_URL}/services`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(res => res.data)
      .then(data => {
        setServices(data.data);
      })

    axios
      .get(`${API_URL}/employees`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .then((data) => {
         const stats = {};
        data.data.forEach((p) => {
          stats[p.service_id] = (stats[p.service_id] || 0) + 1;
        });
        setTotalFonctions(stats);
        setEmployees(data.data);
        
      })
      .catch((err) => console.log(err));
  }, [token]);

  const styles = {
    container: {
      background: "linear-gradient(180deg, #FFF8E7 0%, #E0F7FA 100%)", // fond clair éducatif
      minHeight: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "20px 0",
    },
    content: {
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 20px",
    },
    title: {
      color: "#1B3B5F",
      fontSize: "2.2rem",
      fontWeight: "700",
      marginBottom: "40px",
      textAlign: "center",
    },
    cards: {
      display: "flex",
      flexWrap: "wrap",
      gap: "25px",
      justifyContent: "center",
      marginBottom: "50px",
    },
    card: {
      flex: "1",
      minWidth: "260px",
      maxWidth: "300px",
      background: "#F4FAFB", // cartes douces
      borderRadius: "20px",
      padding: "30px 20px",
      textAlign: "center",
      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      transition: "all 0.3s ease",
      color: "#1B3B5F",
    },
    cardHover: {
      transform: "translateY(-6px)",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },
    cardTitle: {
      fontSize: "1.2rem",
      marginTop: "15px",
      marginBottom: "10px",
      fontWeight: "600",
    },
    cardValue: {
      fontSize: "2.2rem",
      fontWeight: "700",
    },
    listContainer: {
      background: "#F4FAFB",
      borderRadius: "16px",
      padding: "25px 30px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      color: "#1B3B5F",
    },
    listTitle: {
      fontSize: "1.4rem",
      marginBottom: "20px",
      borderBottom: "2px solid #4DB6AC", // accent vert doux
      paddingBottom: "8px",
      fontWeight: "600",
    },
    listItem: {
      fontSize: "1rem",
      marginBottom: "12px",
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      borderBottom: "1px solid #D0E6E6",
      fontWeight: "500",
    },
  };

  const renderCard = (icon, title, value) => (
    <div
      style={styles.card}
      onMouseOver={(e) =>
        Object.assign(e.currentTarget.style, styles.cardHover)
      }
      onMouseOut={(e) =>
        Object.assign(e.currentTarget.style, {
          transform: "none",
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        })
      }
    >
      {icon}
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardValue}>{value}</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Tableau de Bord</h1>

        {/* Cartes de statistiques */}
        <div style={styles.cards}>
          {renderCard(
            <FaUsers size={40} color="#4DB6AC" />,
            "Total Personnel",
            employees.length
          )}
          {renderCard(
            <FaChartPie size={40} color="#4DB6AC" />,
            "Nombre de Fonctions",
            Object.keys(services).length
          )}
          {renderCard(
            <FaUserTie size={40} color="#4DB6AC" />,
            "Administratifs",
            totalFonctions["Administratif"] || 0
          )}
        </div>

        {/* Liste par fonction */}
        <div style={styles.listContainer}>
          <h3 style={styles.listTitle}>
            Répartition du personnel par fonction
          </h3>
          {Object.entries(totalFonctions).length === 0 ? (
            <p style={{ color: "#555" }}>Aucune donnée disponible.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {Object.entries(totalFonctions).map(([fonction, count]) => (
                <li key={fonction} style={styles.listItem}>
                  <span>{fonction}</span>
                  <strong>{count}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

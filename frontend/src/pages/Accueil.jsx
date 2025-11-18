// src/pages/Accueil.jsx
import { useNavigate } from "react-router-dom";

export default function Accueil() {
  const navigate = useNavigate();

  return (
    <main
      style={{
        height: "calc(100vh - 80px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "20px",
        background: "linear-gradient(135deg, #FFF8E7 0%, #E0F7FA 100%)", // beige vers bleu clair
        color: "#1B3B5F",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          marginBottom: "20px",
          textShadow: "2px 2px 10px rgba(0,0,0,0.1)",
          transform: "translateY(-20px)",
          opacity: 0,
          animation: "fadeInDown 1s forwards",
        }}
      >
        Bienvenue à la CISCO Mahajanga I
      </h1>

      <div
        style={{
          width: "140px",
          height: "4px",
          backgroundColor: "#4DB6AC", // accent vert doux
          margin: "0 auto 30px",
          borderRadius: "2px",
          transform: "scaleX(0)",
          animation: "lineExpand 1s forwards 0.8s",
          transformOrigin: "left",
        }}
      ></div>

      <p
        style={{
          fontSize: "1.2rem",
          maxWidth: "700px",
          lineHeight: "1.6",
          marginBottom: "50px",
          color: "rgba(27,59,95,0.95)",
          textShadow: "1px 1px 3px rgba(0,0,0,0.1)",
          transform: "translateY(20px)",
          opacity: 0,
          animation: "fadeInUp 1s forwards 1s",
        }}
      >
        La CISCO Mahajanga I veille à la qualité de l’éducation dans la région,
        en supervisant les établissements scolaires et en facilitant la gestion
        du personnel et des informations administratives.
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          backgroundColor: "#4DB6AC",
          color: "#FFF",
          padding: "15px 40px",
          fontSize: "1rem",
          fontWeight: "bold",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = "#26A69A";
          e.target.style.transform = "translateY(-3px) scale(1.05)";
          e.target.style.boxShadow = "0 8px 20px rgba(0,0,0,0.25)";
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = "#4DB6AC";
          e.target.style.transform = "translateY(0) scale(1)";
          e.target.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
        }}
      >
        Accéder au Dashboard
      </button>

      <style>{`
        @keyframes fadeInDown { to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes lineExpand { to { transform: scaleX(1); } }
      `}</style>
    </main>
  );
}

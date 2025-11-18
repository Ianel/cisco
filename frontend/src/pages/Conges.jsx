import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Personnels.css";

function Conges() {
  const API_URL = "http://localhost:4000/api/conges"; // ← backend sur le port 4000

  const [conges, setConges] = useState([]);
  const [personnels, setPersonnels] = useState([]);
  const [selectedPersonnel, setSelectedPersonnel] = useState("");
  const [search, setSearch] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  const [currentConge, setCurrentConge] = useState({
    nom: "",
    type: "",
    date_debut: "",
    date_fin: "",
    //email: "",
    duree: "",
    statut: "",
  });

  // Récupérer tous les personnels
  useEffect(() => {
    fetchPersonnels();
    fetchConges();
  }, []);

  const fetchConges = () => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.success) {
          setConges(res.data.results);
        }
      })
      .catch((err) => console.log(err));
  };

  const fetchPersonnels = () => {
    axios
      .get("http://localhost:4000/api/personnels")
      .then((res) => {
        if (res.data.success) {
          setPersonnels(res.data.results);
        }
      })
      .catch((err) => console.log(err));
  };

  const filtered = conges.filter((p) =>
     p.nom.toLowerCase().includes(search.toLowerCase())
  );

  // Supprimer
  const handleSupprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce conge ?")) {
      axios
        .delete(`${API_URL}/${id}`)
        .then(() => setConges(conges.filter((p) => p.id !== id)))
        .catch((err) => console.log(err));
    }
  };

  // Ajouter / Modifier
  const handleSubmit = () => {
    //const { nom, prenom,adresse, fonction,contact, date_embauche } = currentConge;
    const { nom, type, date_debut, date_fin, duree, statut } = currentConge;
    //if (!nom || !prenom || !adresse|| !fonction || !contact || !date_embauche||) {
    if (!nom || !type || !date_debut || !date_fin || !duree || !statut) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (currentConge.id) {
      // Modifier
      axios
        .put(`${API_URL}/${currentConge.id}`, currentConge)
        .then(() => {
          setConges(
            conges.map((p) => (p.id === currentConge.id ? currentConge : p))
          );
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    } else {
      // Ajouter

      //axios.get("http://localhost:4000/personnels");

      axios
        .post(API_URL, {
          type: currentConge.type,
          nom: currentConge.nom,
          start_date: currentConge.date_debut,
          end_date: currentConge.date_fin,
          duration: currentConge.duree,
          statut: currentConge.statut,
        })
        .then((res) => {
          if (res.data.success) {
            setConges((prevConges) => [...prevConges, currentConge]);
          }
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    }
  };

  const formatDate = (val) => {
    if (!val) return ""; // si vide ou null → on retourne vide
    return new Date(val).toISOString().split("T")[0];
  };

  return (
    <div className="container">
      {/* En-tête */}
      <div
        className="card official"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0, color: "var(--blue-main)" }}>
          Gestion des congés
        </h2>
        <button
          className="btn btn-alt"
          onClick={() => {
            setCurrentConge({
              nom: "",
              type: "",
              date_debut: "",
              date_fin: "",
              duree: "",
              statut: "",
            });
            setFormVisible(true);
          }}
        >
          + Ajouter
        </button>
      </div>

      {/* Recherche */}
      <div
        className="card"
        style={{ display: "flex", justifyContent: "flex-end" }}
      >
        <input
          type="text"
          placeholder="🔍 Rechercher un personnel..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.15)",
            width: "300px",
            fontSize: "15px",
          }}
        />
      </div>

      {/* Formulaire Ajouter / Modifier */}
      {formVisible && (
        <div
          className="card"
          style={{ margin: "16px 0", padding: "16px", background: "#f9f9f9" }}
        >
          <h3>{currentConge.id ? "Modifier Congé" : "Ajouter Congé"}</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {/* <label>Nom de l'employé</label>
            <select
              name="personnels"
              id="personnels"
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  nom: e.target.value,
                })
              }
            >
              {personnels.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nom}
                </option>
              ))}
            </select> */}
            <input
              type="text"
              placeholder="Nom de l'employé"
              value={currentConge.nom}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  nom: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Type de congé"
              value={currentConge.type}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  type: e.target.value,
                })
              }
            />
            <input
              type="date"
              placeholder="Date de début"
              value={formatDate(currentConge.date_debut)}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  date_debut: e.target.value,
                })
              }
            />
            <input
              type="date"
              placeholder="Date de fin"
              value={formatDate(currentConge.date_fin)}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  date_fin: e.target.value,
                })
              }
            />
            <input
              type="number"
              placeholder="Durée en jours"
              value={currentConge.duree}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  duree: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Statut"
              value={currentConge.statut}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  statut: e.target.value,
                })
              }
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <button className="btn btn-alt" onClick={handleSubmit}>
              {currentConge.id ? "Modifier" : "Ajouter"}
            </button>
            <button
              className="btn btn-danger"
              style={{ marginLeft: "10px" }}
              onClick={() => setFormVisible(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Table des conges */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Employé</th>
              <th>Type de congé</th>
              <th>Date de début</th>
              <th>Date de fin</th>
              <th>Durée</th>
              <th>Statut</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered &&
              filtered.map((p) => {
                console.log("Nom" + p.nom);
                return (
                  <tr key={p.id}>
                    <td>{p.nom}</td>
                    <td>{p.type}</td>
                    <td>{formatDate(p.date_debut)}</td>
                    <td>{formatDate(p.date_fin)}</td>
                    <td>{p.duree}</td>
                    <td>{p.statut}</td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn btn-alt"
                        style={{ marginRight: "8px" }}
                        onClick={() => {
                          setCurrentConge(p);
                          setFormVisible(true);
                        }}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleSupprimer(p.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {conges.length === 0 && (
          <div
            style={{ padding: "16px", color: "#6b7886", textAlign: "center" }}
          >
            Aucun personnel trouvé.
          </div>
        )}
      </div>
    </div>
  );
}

export default Conges;

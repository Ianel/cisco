import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./Personnels.css";
import { getToken } from "../helpers/token";

function getDurationDays(start, end) {
  if (!start || !end) return "";
  const startDate = new Date(start);
  const endDate = new Date(end);
  if (isNaN(startDate) || isNaN(endDate)) return "";
  const diff = Math.abs(endDate - startDate);
  return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
}

function Conges() {
  // ✅ Routes backend
  const API_URL = "http://localhost:4000/api/timeoffs";
  const API_PERSONNELS = "http://localhost:4000/api/employees";
  const API_TYPES = "http://localhost:4000/api/timeoff-types";

  const token = getToken();

  const [conges, setConges] = useState([]);
  const [personnels, setPersonnels] = useState([]);
  const [types, setTypes] = useState([]);
  const [search, setSearch] = useState("");
  const [formVisible, setFormVisible] = useState(false);

  const [currentConge, setCurrentConge] = useState({
    employee_id: "",
    timeoff_type_id: "",
    start_date: "",
    end_date: "",
    duration: "",
    status: "",
  });

  // --- Fetch Timeoffs ---
  const fetchConges = useCallback(() => {
    axios
      .get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        if (res.data.success) setConges(res.data.data);
      })
      .catch((err) => console.log(err));
  }, [token]);

  // --- Fetch Personnels ---
  const fetchPersonnels = useCallback(() => {
    axios
      .get(API_PERSONNELS, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        if (res.data.success) setPersonnels(res.data.data);
      })
      .catch((err) => console.log(err));
  }, [token]);

  // --- Fetch Timeoff Types ---
  const fetchTypes = useCallback(() => {
    axios
      .get(API_TYPES, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        if (res.data.success) setTypes(res.data.data);
      })
      .catch((err) => console.log(err));
  }, [token]);

  useEffect(() => {
    fetchConges();
    fetchPersonnels();
    fetchTypes();
  }, [fetchConges, fetchPersonnels, fetchTypes]);

  // --- Filtrage par ID de personnel ---
  const filtered =
    conges &&
    conges.filter(
      (c) =>
        String(c.first_name).toLowerCase().includes(search.toLowerCase()) ||
        String(c.last_name).toLowerCase().includes(search.toLowerCase())
    );

  // --- Récupérer le nom de l'employé ---
  const getEmployeeName = (id) => {
    const emp = personnels.find((p) => p.employee_id === id);
    return emp ? `${emp.first_name} ${emp.last_name}` : "Inconnu";
  };

  // --- Récupérer le libellé du type de congé ---
  const getTypeLabel = (id) => {
    const type = types.find((t) => t.timeoff_type_id === id || t.id === id);
    return type ? type.label : "Inconnu";
  };

  // --- Supprimer un congé ---
  const handleSupprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce congé ?")) {
      axios
        .delete(`${API_URL}/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => setConges(conges.filter((c) => c.timeoff_id !== id)))
        .catch((err) => console.log(err));
    }
  };

  // --- Ajouter ou Modifier un congé ---
  const handleSubmit = () => {
    const { employee_id, timeoff_type_id, start_date, end_date, status } =
      currentConge;

    if (
      !employee_id ||
      !timeoff_type_id ||
      !start_date ||
      !end_date ||
      !status
    ) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (currentConge.timeoff_id) {
      // Modifier
      axios
        .put(`${API_URL}/${currentConge.timeoff_id}`, currentConge, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          setConges(
            conges.map((c) =>
              c.timeoff_id === currentConge.timeoff_id ? currentConge : c
            )
          );
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    } else {
      // Ajouter
      axios
        .post(API_URL, currentConge, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          if (res.data.success) {
            setConges((prevConges) => [...prevConges, res.data.data]);
          }
          setFormVisible(false);
        })
        .catch((err) => console.log(err));
    }
  };

  // --- Format de date ---
  const formatDate = (val) => {
    if (!val) return "";
    return new Date(val).toISOString().split("T")[0];
  };

  return (
    <div className="container">
      {/* Header */}
      <div
        className="card official"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <h2 style={{ margin: 0, color: "var(--blue-main)" }}>
          Gestion des congés
        </h2>
        <button
          className="btn btn-alt"
          onClick={() => {
            setCurrentConge({
              employee_id: "",
              timeoff_type_id: "",
              start_date: "",
              end_date: "",
              duration: "",
              status: "",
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
          placeholder="🔍 Rechercher par ID personnel..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.15)",
            width: "300px",
          }}
        />
      </div>

      {/* Formulaire */}
      {formVisible && (
        <div className="card" style={{ margin: "16px 0" }}>
          <h3>
            {currentConge.timeoff_id ? "Modifier Congé" : "Ajouter Congé"}
          </h3>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {/* Employé */}
            <select
              value={currentConge.employee_id}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  employee_id: e.target.value,
                })
              }
            >
              <option value="">-- Choisir un employé --</option>
              {personnels &&
                personnels.map((p) => (
                  <option key={p.employee_id} value={p.employee_id}>
                    {p.first_name} {p.last_name}
                  </option>
                ))}
            </select>

            {/* Type de congé */}
            <select
              value={currentConge.timeoff_type_id}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  timeoff_type_id: e.target.value,
                })
              }
            >
              <option value="">-- Type de congé --</option>
              {types &&
                types.map((t) => (
                  <option key={t.timeoff_type_id} value={t.timeoff_type_id}>
                    {t.label}
                  </option>
                ))}
            </select>

            {/* Dates */}
            <input
              type="date"
              value={formatDate(currentConge.start_date)}
              onChange={(e) =>
                setCurrentConge({
                  ...currentConge,
                  start_date: formatDate(e.target.value),
                })
              }
            />
            <input
              type="date"
              value={formatDate(currentConge.end_date)}
              onChange={(e) => {
                const newEndDate = formatDate(e.target.value);
                let newDuration = currentConge.duration;
                if (currentConge.start_date && newEndDate) {
                  newDuration = Math.round(
                    (new Date(newEndDate) - new Date(currentConge.start_date)) /
                      (1000 * 60 * 60 * 24) +
                      1
                  );
                }
                setCurrentConge({
                  ...currentConge,
                  end_date: newEndDate,
                  duration: newDuration,
                });
              }}
            />

            {/* Durée */}
            <input
              disabled
              type="number"
              placeholder="Durée (jours)"
              value={getDurationDays(
                currentConge.start_date,
                currentConge.end_date
              )}
            />

            {/* Statut */}
            <select
              value={currentConge.status}
              onChange={(e) =>
                setCurrentConge({ ...currentConge, status: e.target.value })
              }
            >
              <option value="">-- Statut --</option>
              <option value="PENDING">En attente</option>
              <option value="APPROVED">Approuvé</option>
              <option value="REJECTED">Refusé</option>
            </select>
          </div>

          <div style={{ marginTop: "10px" }}>
            <button className="btn btn-alt" onClick={handleSubmit}>
              {currentConge.timeoff_id ? "Modifier" : "Ajouter"}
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

      {/* Tableau */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Employé</th>
              <th>Type</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Durée</th>
              <th>Statut</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered &&
              filtered.map((c) => (
                <tr key={c.id}>
                  <td>{getEmployeeName(c.employee_id)}</td>
                  <td>{getTypeLabel(c.timeoff_type_id)}</td>
                  <td>{formatDate(c.start_date)}</td>
                  <td>{formatDate(c.end_date)}</td>
                  <td>{c.duration}</td>
                  <td>{c.status}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      className="btn btn-alt"
                      style={{ marginRight: "8px" }}
                      onClick={() => {
                        setCurrentConge(c);
                        setFormVisible(true);
                      }}
                    >
                      Modifier
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleSupprimer(c.timeoff_id)}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {conges && conges.length === 0 && (
          <div style={{ padding: "16px", textAlign: "center" }}>
            Aucun congé trouvé.
          </div>
        )}
      </div>
    </div>
  );
}

export default Conges;

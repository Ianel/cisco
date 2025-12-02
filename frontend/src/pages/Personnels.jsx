import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./Personnels.css";
import { API_URL, FILE_URL } from "../constants/urls";
import { getToken } from "../helpers/token";

function Personnels() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [services, setServices] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState({
    service_id: null,
    employee_number: "",
    first_name: "",
    last_name: "",
    address: "",
    hiring_date: "",
    phone_number: "",
    email: "",
    salary: null,
    photo_url: "",
    job_title: "",
    cin_number: "",
  });
  const token = getToken();

  const fetchServices = useCallback(() => {
    axios
      .get(`${API_URL}/services`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => res.data)
      .then((data) => {
        if (data.success) {
          setServices(data.data);
        }
      })
      .catch((err) => console.log(err));
  }, [token]);

  const fetchEmployees = useCallback(() => {
    axios
      .get(`${API_URL}/employees`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => res.data)
      .then((data) => {
        if (data.success) {
          let formattedEmployee = data.data.map((e) => ({
            ...e,
            hiring_date: e.hiring_date.split("T")[0],
          }));
          setEmployees(formattedEmployee);
        }
      })
      .catch((err) => console.log(err));
  }, [token]);

  // Récupérer tous les employees
  useEffect(() => {
    fetchServices();
    fetchEmployees();
  }, [profilePhoto, fetchEmployees, fetchServices]);

  const getServiceLabel = (service_id) => {
    const service = services.find((s) => s.service_id === service_id);
    return service ? service.label : "N/A";
  };

  const filtered = employees.filter(
    (p) =>
      p.last_name.toLowerCase().includes(search.toLowerCase()) ||
      p.first_name.toLowerCase().includes(search.toLowerCase()) ||
      p.job_title.toLowerCase().includes(search.toLowerCase()) ||
      getServiceLabel(p.service_id).toLowerCase().includes(search.toLowerCase())
  );

  // Supprimer
  const handleSupprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce personnel ?")) {
      axios
        .delete(`${API_URL}/employees/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => setEmployees(employees.filter((p) => p.employee_id !== id)))
        .catch((err) => console.log(err));
    }
  };

  // Ajouter / Modifier
  const handleSubmit = () => {
    const {
      first_name,
      last_name,
      address,
      hiring_date,
      phone_number,
      email,
      salary,
      job_title,
      cin_number,
    } = currentEmployee;

    if (
      !first_name ||
      !last_name ||
      !address ||
      !hiring_date ||
      !phone_number ||
      !email ||
      !salary ||
      !job_title ||
      !cin_number
    ) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const form = new FormData();
    form.append("profilePhoto", profilePhoto);

    if (currentEmployee.employee_id) {
      axios
        .post(`${API_URL}/upload-profilePhoto`, form, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((res) => res.data)
        .then((data) => {
          if (data.success) {
            axios
              .put(
                `${API_URL}/employees/${currentEmployee.employee_id}`,
                {
                  ...currentEmployee,
                  photo_url: `${FILE_URL}/${data.data}`,
                },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              )
              .then((rep) => rep.data)
              .then((finalRes) => {
                if (finalRes.success) {
                  setEmployees(
                    employees.map((p) =>
                      p.employee_id === currentEmployee.employee_id
                        ? currentEmployee
                        : p
                    )
                  );
                }
                setFormVisible(false);

                fetchEmployees();
              })
              .catch((err) => console.log(err));
          }
        });

      // Modifier
      /*   axios
        .put(`${API_URL}/employees/${currentEmployee.employee_id}`, currentEmployee, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        .then(() => {
          setEmployees(
            employees.map((p) =>
              p.employee_id === currentEmployee.employee_id ? currentEmployee : p
            )
          );
          setFormVisible(false);
        })
        .catch((err) => console.log(err)); */
    } else {
      // Ajouter

      axios
        .post(`${API_URL}/upload-profilePhoto`, form, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })
        .then((res) => res.data)
        .then((data) => {
          if (data.success) {
            console.log("url" + data.data);

            axios
              .post(
                `${API_URL}/employees`,
                {
                  ...currentEmployee,
                  photo_url: `${FILE_URL}/${data.data}`,
                },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              )
              .then((rep) => rep.data)
              .then((finalRes) => {
                if (finalRes.success) {
                  setEmployees((prevemployees) => [
                    ...prevemployees,
                    currentEmployee,
                  ]);
                }
                setFormVisible(false);

                fetchEmployees();
              })
              .catch((err) => console.log(err));
          }
        });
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
          Gestion du Personnel
        </h2>
        <button
          className="btn btn-alt"
          onClick={() => {
            setCurrentEmployee({
              service_id: null,
              employee_number: "",
              first_name: "",
              last_name: "",
              address: "",
              email: "",
              phone_number: "",
              hiring_date: "",
              job_title: "",
              photo_url: null,
              salary: null,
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
          <h3>
            {currentEmployee.id ? "Modifier Employee" : "Ajouter Employee"}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {/*   <input
              type="number"
              placeholder="Service ID"
              value={currentEmployee.service_id}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  service_id: e.target.value,
                })
              }
            /> */}
            <select
              name="service"
              id="service"
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  service_id: e.currentTarget.value,
                })
              }
            >
              <option>Choisissez un service: </option>
              {services &&
                services.map((s) => {
                  return (
                    <option value={s.service_id} key={s.service_id}>
                      {s.label}
                    </option>
                  );
                })}
            </select>
            <input
              type="text"
              placeholder="Nom"
              value={currentEmployee.last_name}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  last_name: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Prénom"
              value={currentEmployee.first_name}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  first_name: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="CIN"
              value={currentEmployee.cin_number}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  cin_number: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Adresse"
              value={currentEmployee.address}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  address: e.target.value,
                })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={currentEmployee.email}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  email: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Téléphone"
              value={currentEmployee.phone_number}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  phone_number: e.target.value,
                })
              }
            />
            <input
              type="date"
              placeholder="Date d'embauche"
              value={formatDate(currentEmployee.hiring_date)}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  hiring_date: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Salaire"
              value={currentEmployee.salary}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  salary: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Poste"
              value={currentEmployee.job_title}
              onChange={(e) =>
                setCurrentEmployee({
                  ...currentEmployee,
                  job_title: e.target.value,
                })
              }
            />
            <input
              type="file"
              placeholder="Photo de l'employé"
              onChange={(e) => setProfilePhoto(e.target.files[0])}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <button className="btn btn-alt" onClick={handleSubmit}>
              {currentEmployee.employee_id ? "Modifier" : "Ajouter"}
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

      {/* Table des employees */}
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Matricule</th>
              <th>Nom et prénom</th>
              <th>Poste</th>
              <th>Service</th>
              <th>Adresse</th>
              <th>Salaire</th>
              <th>Contact</th>
              <th>Date d'embauche</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered &&
              filtered.map((p) => {
                console.log("Nom" + p.nom);
                return (
                  <tr key={p.employee_id}>
                    <td>
                      {p.photo_url ? (
                        <img src={p.photo_url} alt="" width={24} />
                      ) : (
                        <p>N/A</p>
                      )}
                    </td>
                    <td>{p.cin_number}</td>
                    <td>
                      {p.last_name} {p.first_name}
                    </td>
                    <td>{p.job_title}</td>
                    <td>{getServiceLabel(p.service_id)}</td>
                    <td>{p.address}</td>
                    <td>{p.salary}</td>
                    <td>
                      {p.phone_number} / {p.email}
                    </td>
                    <td>{formatDate(p.hiring_date) || "N/A"}</td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn btn-alt"
                        style={{ marginRight: "8px" }}
                        onClick={() => {
                          setCurrentEmployee(p);
                          setFormVisible(true);
                        }}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleSupprimer(p.employee_id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {employees.length === 0 && (
          <div
            style={{ padding: "16px", color: "#6b7886", textAlign: "center" }}
          >
            Aucun Employee trouvé.
          </div>
        )}
      </div>
    </div>
  );
}

export default Personnels;

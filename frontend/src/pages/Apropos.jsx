export default function Apropos() {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#fffdf5", // fond scolaire
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          background: "#ffffff", // carte blanche
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)", // ombre douce
        }}
      >
        <h1
          style={{
            color: "#4B3832", // brun foncé
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          À propos de la CISCO Mahajanga 1
        </h1>

        <p
          style={{
            color: "#4B3832",
            lineHeight: "1.7",
            marginBottom: "15px",
          }}
        >
          La <strong>CISCO Mahajanga 1</strong> est un service éducatif régional
          qui supervise et améliore la qualité de l’enseignement. Elle coordonne
          les établissements scolaires, les enseignants et le personnel
          administratif pour assurer un fonctionnement harmonieux et efficace du
          système éducatif.
        </p>

        <p
          style={{
            color: "#4B3832",
            lineHeight: "1.7",
            marginBottom: "15px",
          }}
        >
          Ce site modernise la gestion du personnel, centralise les informations
          administratives et facilite l’accès aux données pour les responsables
          et enseignants. Il permet un suivi clair et transparent des activités
          éducatives.
        </p>

        <h3 style={{ color: "#F9D56E", marginBottom: "10px" }}>
          Nos missions principales :
        </h3>
        <ul
          style={{
            marginLeft: "20px",
            marginBottom: "20px",
            color: "#4B3832",
            lineHeight: "1.6",
          }}
        >
          <li>
            Organiser efficacement le personnel enseignant et administratif.
          </li>
          <li>
            Améliorer les processus administratifs avec des outils modernes.
          </li>
          <li>
            Faciliter l’accès aux informations scolaires pour enseignants,
            élèves et parents.
          </li>
          <li>
            Garantir la transparence et la qualité dans la gestion des
            établissements scolaires.
          </li>
        </ul>

        <p
          style={{
            color: "#4B3832",
            lineHeight: "1.7",
            marginBottom: "15px",
          }}
        >
          Le site permet l’ajout, la modification et la suppression du
          personnel, la consultation des informations par catégorie et la
          recherche rapide, afin de créer un environnement éducatif organisé et
          accessible.
        </p>

        <p style={{ marginTop: "30px", textAlign: "center", color: "#8B6D5C" }}>
          Réalisé par :{" "}
          <strong style={{ color: "#4B3832" }}>Adrianna Harinoro</strong> —
          Étudiant(e) en Informatique
        </p>
      </div>
    </div>
  );
}

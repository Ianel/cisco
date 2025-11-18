import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Accueil from "./pages/Accueil";
import Dashboard from "./pages/Dashboard";
import Personnels from "./pages/Personnels";
import Apropos from "./pages/Apropos";
import Login from "./pages/Login";
import Conges from "./pages/Conges";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      {/* Route login indépendante */}
      <Route path="/login" element={<Login />} />

      {/* Layout avec Header pour toutes les pages protégées */}
      <Route element={token ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/personnels" element={<Personnels />} />
        <Route path="/conges" element={<Conges />} />
        <Route path="/apropos" element={<Apropos />} />
      </Route>
    </Routes>
  );
}

export default App;

import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../components/pages/Home";
import Dashboard from "../components/pages/Dashboard";
import NotFound from "../components/pages/NotFound";
import Login from "../components/authForm/Login";
import Register from "../components/authForm/Register";

// Componentes de Países
import CountryCreate from "../components/countryForm/CountryCreate";
import CountryUpdate from "../components/countryForm/CountryUpdate";

//Componentes de Perfiles 

import ProfileSelector from "../components/pages/profile/ProfileSelector";
import ProfileCreate from "../components/pages/profile/ProfileCreate";
import ProfileUpdate from "../components/pages/profile/ProfileUpdate";
import ProfileDetail from "../components/pages/profile/ProfileDetail";

// Ruta protegida
import PrivateRoute from "./PrivateRouter";

const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Rutas privadas */}
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/crear-pais" element={<CountryCreate />} />
        <Route path="/editar-pais/:id" element={<CountryUpdate />} />
        <Route path="/profiles" element={<ProfileSelector />} />
        <Route path="/profiles-create" element={<ProfileCreate />} />
        <Route path="/profiles/:id" element={<ProfileDetail />} />
        <Route path="/profiles-edit/:id" element={<ProfileUpdate />} />
      </Route>

      {/* NotFound */}
      <Route path="/not-found" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  );
};

export default AppRouter;

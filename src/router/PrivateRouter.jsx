import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const PrivateRoute = () => {
  const { user } = useAuth();

  // Si hay usuario → renderiza el Outlet (las rutas hijas privadas)
  // Si no hay usuario → redirige al login
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;

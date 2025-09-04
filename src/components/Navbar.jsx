import { useState } from "react";
import { useCountriesContext } from "../contexts/CountriesContext";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react"; // iconos hamburguesa

const Navbar = () => {
  const { favorites, handleOpenModalFavorites } = useCountriesContext();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsOpen(false); // cerrar menú al hacer logout
  };

  return (
    <header className="p-4 bg-white text-gray-800 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo + Título */}
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/197/197573.png"
            alt="Logo Países"
            className="w-10 h-10"
          />
          <Link to="/">
            <h1 className="text-2xl font-bold text-green-800">ViajePlus</h1>
          </Link>
        </div>

        {/* Botón Hamburguesa - visible solo en móvil */}
        <button
          className="md:hidden text-green-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Menú completo - visible en desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {user && (
            <>
              <button
                onClick={() => navigate("/dashboard")}
                className="btn btn-ghost text-green-700 hover:bg-green-100 rounded-full font-bold"
              >
                Dashboard
              </button>

              <button
                onClick={handleOpenModalFavorites}
                className="btn btn-ghost text-green-700 hover:bg-green-100 rounded-full font-bold"
              >
                Favoritos ({favorites.length})
              </button>
              <button
                onClick={() => navigate("/profiles")}
                className="btn btn-ghost text-green-700 hover:bg-green-100 rounded-full font-bold"
              >
                Selector de Perfiles
              </button>
            </>
          )}

          {user ? (
            <>
              <span className="text-sm text-gray-600">
                Bienvenido, <b>{user.username}</b>
              </span>
              <button
                onClick={handleLogout}
                className="bg-green-800 hover:bg-green-900 text-white font-semibold py-2 px-4 rounded-full shadow-md"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-green-800 hover:bg-green-900 text-white font-semibold py-2 px-6 rounded-full shadow-md"
              >
                🔑 Iniciar sesión
              </Link>
              <Link
                to="/register"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-full shadow-md"
              >
                ✨ Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Menú desplegable en móvil */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-gray-50 p-4 rounded-lg shadow-md">
          {user && (
            <>
              <button
                onClick={() => {
                  navigate("/dashboard");
                  setIsOpen(false);
                }}
                className="text-green-700 hover:bg-green-100 py-2 px-4 rounded-lg text-left"
              >
                📊 Dashboard
              </button>

              <button
                onClick={() => {
                  handleOpenModalFavorites();
                  setIsOpen(false);
                }}
                className="text-green-700 hover:bg-green-100 py-2 px-4 rounded-lg text-left"
              >
                ❤️ Favoritos ({favorites.length})
              </button>
            </>
          )}

          {user ? (
            <>
              <span className="text-sm text-gray-600">
                Bienvenido, <b>{user.username}</b>
              </span>
              <button
                onClick={handleLogout}
                className="bg-green-800 hover:bg-green-900 text-white font-semibold py-2 px-4 rounded-lg"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="bg-green-800 hover:bg-green-900 text-white font-semibold py-2 px-6 rounded-lg text-center"
              >
                🔑 Iniciar sesión
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg text-center"
              >
                ✨ Registrarse
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;

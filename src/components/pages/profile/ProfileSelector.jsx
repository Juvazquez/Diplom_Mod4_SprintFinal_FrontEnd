import ProfileCard from "./ProfileCard";
import { useProfileContext } from "../../../contexts/ProfileContext";
import { useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader"; 
import { useEffect } from "react";

const ProfileSelector = () => {
  const { profiles, loading, fetchProfiles } = useProfileContext();

  const navigate = useNavigate();
  useEffect(() => {
    fetchProfiles(); // vuelve a pedir la lista al backend
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <ClipLoader color="#166534" size={80} /> {/* verde oscuro */}
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-gray-900">
      {/* Título */}
      <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">
        Seleccioná tu Perfil
      </h1>
      <p className="text-gray-600 mb-8 text-center">
        Elegí un perfil para comenzar
      </p>

      {/* Grid de perfiles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 px-4 md:px-8">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile._id} // 👈 ahora garantizás unicidad
            name={profile.name}
            avatar={profile.avatar}
            onClick={() => navigate(`/profiles/${profile._id}`)}
          />
        ))}

        {/* Card para agregar un nuevo perfil */}
        <div
          onClick={() => navigate("/profiles-create")}
          className="card w-28 md:w-40 bg-green-50 border border-green-100 shadow hover:shadow-lg cursor-pointer transition-transform hover:scale-105 flex flex-col items-center justify-center"
        >
          <div className="flex items-center justify-center w-full h-24 md:h-32">
            <span className="text-4xl font-bold text-green-700">+</span>
          </div>
          <div className="card-body p-2 text-center">
            <p className="text-sm md:text-base font-semibold text-green-800">
              Agregar perfil
            </p>
          </div>
        </div>
      </div>

      {/* Botón administrar perfiles */}
      <button className="btn btn-success mt-10 rounded-full px-6 shadow-md hover:shadow-lg">
        Administrar perfiles
      </button>
    </section>
  );
};

export default ProfileSelector;

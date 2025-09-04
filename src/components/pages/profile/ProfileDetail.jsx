import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProfileContext } from "../../../contexts/ProfileContext";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const ProfileDetail = () => {
  const { id } = useParams();
  const { profiles, deleteProfile } = useProfileContext();
  const navigate = useNavigate();

  const profile = profiles.find((profile) => profile._id === id);

  const handleDeleteSwal = async () => {
    const confirmDelete = await Swal.fire({
      title: "¿Estás seguro de que deseas eliminar este perfil?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (confirmDelete.isConfirmed) {
      try {
        await deleteProfile(id);
        toast.success(`Perfil con ID ${id} eliminado con éxito`);
        navigate("/profiles");
      } catch (error) {
        toast.error(`Error al eliminar el perfil con ID ${id}`);
        console.error(error);
      }
    } else {
      toast.info("Eliminación de perfil cancelada");
    }
  };

  return (
    <>
      {profile ? (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8 text-gray-900">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-8">
            Administra el perfil
          </h1>

          {/* Avatar + nombre */}
          <div className="flex flex-col items-center mb-10">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full shadow-lg mb-4 border-4 border-green-200"
            />
            <p className="text-xl font-semibold">{profile.name}</p>
          </div>

         

          {/* Botones de acción */}
          <div className="flex flex-col md:flex-row gap-4 mt-10">
            <button
              onClick={() => navigate("/profiles")}
              className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg shadow hover:bg-gray-300 transition"
            >
              Volver
            </button>

            <button
              onClick={() => navigate(`/profiles-edit/${id}`)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-500 transition"
            >
              Editar Perfil
            </button>

            <button
              onClick={handleDeleteSwal}
              className="bg-red-600 text-white px-6 py-2 rounded-lg shadow hover:bg-red-500 transition"
            >
              Eliminar Perfil
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-screen text-center">
          <h1 className="text-2xl font-bold text-green-800">
            Perfil no encontrado
          </h1>
          <p className="text-gray-600 mt-2">
            No se pudo encontrar el perfil con ID: {id}
          </p>
          <button
            onClick={() => navigate("/profiles")}
            className="bg-green-600 text-white px-6 py-2 mt-6 rounded-lg shadow hover:bg-green-500 transition"
          >
            Volver
          </button>
        </div>
      )}
    </>
  );
};

export default ProfileDetail;

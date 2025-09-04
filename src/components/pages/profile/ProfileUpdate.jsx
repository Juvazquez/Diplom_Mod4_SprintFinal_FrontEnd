import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useProfileContext } from "../../../contexts/ProfileContext";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const ProfileUpdate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const [error, setError] = useState(null);
  const { id } = useParams();
  const { profiles, updateProfile } = useProfileContext();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await updateProfile(id, data);

      // Usamos SweetAlert2 en lugar de alert()
      await Swal.fire({
        title: "¡Perfil actualizado!",
        text: "Los cambios se guardaron correctamente.",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#16a34a", // verde tailwind
      });

      navigate(`/profiles`);
    } catch (err) {
      setError("Error al actualizar el perfil");
      console.error(err);

      Swal.fire({
        title: "Error",
        text: "No se pudo actualizar el perfil.",
        icon: "error",
        confirmButtonText: "Cerrar",
        confirmButtonColor: "#dc2626", // rojo tailwind
      });
    }
  };

  // Cargar datos del perfil al montar el componente
  useEffect(() => {
    const currentProfile = profiles.find(
      (p) => p._id === id || p.id === id // soporta _id o id
    );

    if (currentProfile) {
      setValue("name", currentProfile.name || "");
      setValue("avatar", currentProfile.avatar || "");
    }
  }, [id, profiles, setValue]);

  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-green-50 border border-green-100 rounded-2xl shadow-lg p-8">
        {/* Título */}
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Actualizar Perfil
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del perfil
            </label>
            <input
              type="text"
              placeholder="Ej: Juan Pérez"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              {...register("name", {
                required: "El nombre es obligatorio",
                minLength: {
                  value: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Avatar */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL del avatar
            </label>
            <input
              type="text"
              placeholder="https://example.com/avatar.png"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              {...register("avatar", {
                required: "La URL del avatar es obligatoria",
                pattern: {
                  value: /^(ftp|http|https):\/\/[^ "]+$/,
                  message: "Ingrese una URL válida",
                },
              })}
            />
            {errors.avatar && (
              <p className="text-red-500 text-sm mt-1">
                {errors.avatar.message}
              </p>
            )}
          </div>

          {/* Botones */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate(`/profiles/${id}`)}
              className="w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ProfileUpdate;

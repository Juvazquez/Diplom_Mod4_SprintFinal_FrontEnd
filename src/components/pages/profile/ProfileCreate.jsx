import React from "react";
import { useProfileContext } from "../../../contexts/ProfileContext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const ProfileCreate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const { addProfile } = useProfileContext();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await addProfile(data);
      navigate("/profiles");
      alert("Perfil creado exitosamente");
    } catch (err) {
      console.error("Error al crear el perfil:", err);
    } finally {
      reset();
    }
  };

  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-green-50 border border-green-100 rounded-2xl shadow-lg p-8">
        {/* Título */}
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Crear nuevo Perfil
        </h2>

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

          {/* Botón */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Crear Perfil
          </button>
        </form>
      </div>
    </section>
  );
};

export default ProfileCreate;

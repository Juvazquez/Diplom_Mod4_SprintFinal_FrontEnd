import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import Swal from "sweetalert2";

const Register = () => {
  const { register: registerUser, user } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (user) return <Navigate to="/" />;

  const onSubmit = async (data) => {
    const response = await registerUser(data);
    if (response) {
      Swal.fire({
        title: "Registro exitoso 🎉",
        text: `Bienvenido ${response.user.username}`,
        icon: "success",
        confirmButtonText: "Ir al dashboard",
      }).then(() => navigate("/list"));
    } else {
      Swal.fire({
        title: "Error",
        text: "No se pudo registrar el usuario",
        icon: "error",
        confirmButtonText: "Intentar de nuevo",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0b2d]">
      <div className="bg-[#1a163d] p-8 rounded-2xl shadow-xl w-full max-w-md border border-blue-500/30">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Crear Cuenta
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Username
            </label>
            <input
              type="text"
              {...register("username", { required: "El username es obligatorio" })}
              className={`mt-1 block w-full p-3 rounded-lg bg-[#0d0b2d] text-white border ${
                errors.username ? "border-red-500" : "border-blue-500/40"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.username && (
              <p className="text-red-400 text-sm">{errors.username.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: "El email es obligatorio" })}
              className={`mt-1 block w-full p-3 rounded-lg bg-[#0d0b2d] text-white border ${
                errors.email ? "border-red-500" : "border-blue-500/40"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.email && (
              <p className="text-red-400 text-sm">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: "La contraseña es obligatoria" })}
              className={`mt-1 block w-full p-3 rounded-lg bg-[#0d0b2d] text-white border ${
                errors.password ? "border-red-500" : "border-blue-500/40"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.password && (
              <p className="text-red-400 text-sm">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;

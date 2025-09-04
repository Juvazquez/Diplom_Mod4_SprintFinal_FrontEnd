import { useForm } from 'react-hook-form'
import { useAuth } from '../../contexts/AuthContext'
import { Navigate, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { user, login } = useAuth()
  const navigate = useNavigate()

  if (user) return <Navigate to="/" />

  const onSubmit = async (data) => {
    const response = await login(data.email, data.password)
    if (response) {
      navigate('/')
    } else {
      Swal.fire({
        title: "Error",
        text: "Credenciales incorrectas",
        icon: "error",
        confirmButtonText: "ok :("
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-green-100">
        <h1 className="text-3xl font-bold text-center text-green-800 mb-6">
          Iniciar Sesión
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email requerido' })}
              className={`mt-1 block w-full p-3 rounded-lg bg-green-50 text-gray-900 border ${
                errors.email ? 'border-red-500' : 'border-green-300'
              } focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password requerido' })}
              className={`mt-1 block w-full p-3 rounded-lg bg-green-50 text-gray-900 border ${
                errors.password ? 'border-red-500' : 'border-green-300'
              } focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

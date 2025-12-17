
import { useState } from "react";
import { useForm } from "react-hook-form";
import "./LoginForm.css";


export default function LoginForm({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid }
  } = useForm({
    mode: "onBlur",
    reValidateMode: "onChange"
  });

  const password = watch("password");

  const onSubmit = async (data) => {

    onLogin?.(data.nombre, data.email);

  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-6"
    >
      <h2 className="text-2xl font-bold mb-6">Iniciar Sesión</h2>

      <div className="mb-4">
        <label className="block mb-2">Nombre</label>
        <input
          type="text"
          placeholder="Nombre"
          {...register("nombre", {
            required: "El nombre es obligatorio",
            minLength: { value: 3, message: "Mínimo 3 caracteres" },
            maxLength: { value: 50, message: "Máximo 50 caracteres" }
          })}
          className={`w-full p-2 border rounded ${
            errors.nombre ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.nombre && (
          <p className="text-red-500 text-sm mt-1">
            {errors.nombre.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-2">Email</label>
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email inválido"
            }
          })}
          className={`w-full p-2 border rounded ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-2">Contraseña</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Contraseña"
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: { value: 6, message: "Mínimo 6 caracteres" },
              maxLength: { value: 20, message: "Máximo 20 caracteres" }
            })}
            className={`w-full p-2 border rounded ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(v => !v)}
            className="absolute right-2 top-2 text-sm"
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="mb-6">
        <label className="block mb-2">Repetir contraseña</label>
        <div className="relative">
          <input
            type={showRepeatPassword ? "text" : "password"}
            placeholder="Repetir contraseña"
            {...register("repeatPassword", {
              required: "Debes repetir la contraseña",
              validate: (value) =>
                value === password || "Las contraseñas no coinciden"
            })}
            className={`w-full p-2 border rounded ${
              errors.repeatPassword ? "border-red-500" : "border-gray-300"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowRepeatPassword(v => !v)}
            className="absolute right-2 top-2 text-sm"
            aria-label={
              showRepeatPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
          >
            {showRepeatPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {errors.repeatPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.repeatPassword.message}
          </p>
        )}

        {!errors.repeatPassword &&
          password &&
          watch("repeatPassword") &&
          watch("repeatPassword") === password && (
            <p className="text-green-600 text-sm mt-1">
              Las contraseñas coinciden
            </p>
          )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !isValid}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-blue-400"
      >
        {isSubmitting ? "Iniciando sesión..." : "Iniciar Sesión"}
      </button>
    </form>
  );
}



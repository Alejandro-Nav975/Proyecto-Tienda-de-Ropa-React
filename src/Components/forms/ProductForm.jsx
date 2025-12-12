
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function ProductForm({ onSubmit, initialData }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid }
  } = useForm({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: initialData || {}
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        placeholder="Título"
        {...register("title", {
          required: "Título obligatorio",
          minLength: { value: 3, message: "Mínimo 3 caracteres" },
          maxLength: { value: 50, message: "Máximo 50 caracteres" }
        })}
      />
      {errors.title && <p>{errors.title.message}</p>}

      <textarea
        placeholder="Descripción"
        {...register("description", {
          required: "Descripción obligatoria",
          minLength: { value: 10, message: "Mínimo 10 caracteres" },
          maxLength: { value: 200, message: "Máximo 200 caracteres" }
        })}
      />
      {errors.description && <p>{errors.description.message}</p>}

      <input
        placeholder="Categoría"
        {...register("category", {
          required: "Categoría obligatoria",
          minLength: { value: 3, message: "Mínimo 3 caracteres" },
          maxLength: { value: 30, message: "Máximo 30 caracteres" }
        })}
      />
      {errors.category && <p>{errors.category.message}</p>}

      <input
        type="number"
        step="0.01"
        placeholder="Precio"
        {...register("price", {
          required: "Precio obligatorio",
          valueAsNumber: true, 
          min: { value: 0.01, message: "Debe ser mayor que 0" }
        })}
      />
      {errors.price && <p>{errors.price.message}</p>}

      <input
        placeholder="URL imagen"
        {...register("image", {
          required: "Imagen obligatoria",
          pattern: {
            value: /^(https?:\/\/).+/i,
            message: "URL no válida"
          }
        })}
      />
      {errors.image && <p>{errors.image.message}</p>}

      <button type="submit" disabled={!isValid}>
        Guardar
      </button>
    </form>
  );
}

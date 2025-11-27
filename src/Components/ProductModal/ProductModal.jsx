import { useEffect, useState } from "react";
import "./ProductModal.css";

const emptyForm = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
};

export default function ProductModal({
  isOpen,
  onClose,
  onSubmit,
  initialProduct,
  mode = "create", 
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialProduct) {
      setForm({
        title: initialProduct.title ?? "",
        price: initialProduct.price ?? "",
        description: initialProduct.description ?? "",
        category: initialProduct.category ?? "",
        image: initialProduct.image ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      category: form.category.trim(),
      image: form.image.trim(),
      rating: initialProduct?.rating ?? { rate: 0, count: 0 }, // mantenemos rating
    };

    onSubmit(payload);
  };

  return (
    <div className="pm-backdrop" onClick={onClose}>
      <div className="pm-modal" onClick={(e) => e.stopPropagation()}>
        <h2>{mode === "edit" ? "Editar producto" : "Nuevo producto"}</h2>

        <form onSubmit={handleSubmit} className="pm-form">
          <label>
            Título
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Precio (€)
            <input
              name="price"
              type="number"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Descripción
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
            />
          </label>

          <label>
            Categoría
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            URL de imagen
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              required
            />
          </label>

          <div className="pm-actions">
            <button type="button" onClick={onClose} className="pm-btn cancel">
              Cancelar
            </button>
            <button type="submit" className="pm-btn ok">
              {mode === "edit" ? "Guardar cambios" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

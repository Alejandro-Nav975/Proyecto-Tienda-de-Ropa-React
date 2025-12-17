import { useDispatch } from "react-redux";
import { createProduct, updateProduct } from "../../store/productsSlice";
import ProductForm from "../forms/ProductForm";
import "./ProductModal.css";

export default function ProductModal({
  isOpen,
  onClose,
  mode = "edit",
  initialProduct,
}) {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const handleSubmit = (data) => {
    if (!data) return;

    if (mode === "create") {
      dispatch(createProduct(data));
      onClose();
      return;
    }

    if (mode === "edit") {
      if (!initialProduct?.id) return;
      dispatch(updateProduct({ id: initialProduct.id, changes: data }));
      onClose();
    }
  };

  const stop = (e) => e.stopPropagation();

  return (
    <div className="pm-overlay" onClick={onClose}>
      <div className="pm-modal" onClick={stop}>
        <div className="pm-header">
          <h3 className="pm-title">
            {mode === "create" ? "Añadir producto" : "Editar producto"}
          </h3>

          <button
            className="pm-close"
            onClick={onClose}
            aria-label="Cerrar"
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="pm-body">
          <ProductForm
            initialData={mode === "edit" ? initialProduct : undefined}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}

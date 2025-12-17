import { useState } from "react";
import { useAuth } from "../../features/auth/useAuth";
import ProductModal from "../ProductModal/ProductModal";
import "./AdminFloatingButton.css";

export default function AdminFloatingButton() {
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);

  if (!isAdmin) return null;

  return (
    <>
      <button
        className="admin-fab"
        onClick={() => setOpen(true)}
        aria-label="Añadir producto"
      >
        <span className="admin-fab-icon">＋</span>
        <span className="admin-fab-text">Añadir producto</span>
      </button>

      <ProductModal
        isOpen={open}
        onClose={() => setOpen(false)}
        mode="create"
      />
    </>
  );
}

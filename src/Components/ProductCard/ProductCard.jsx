import { useState } from "react";
import useCart from "../../features/useCart";
import useAuth from "../../features/useAuth";
import useProducts from "../../features/UseProducts";
import ProductModal from "../ProductModal/ProductModal";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isAdmin } = useAuth();
  const { updateProduct, deleteProduct } = useProducts();

  const [openEdit, setOpenEdit] = useState(false);

  const handleEdit = async (payload) => {
    await updateProduct(product.id, payload);
    setOpenEdit(false);
  };

  const handleDelete = async () => {
    const ok = confirm(`¿Eliminar "${product.title}"?`);
    if (!ok) return;
    await deleteProduct(product.id);
  };

  return (
    <div className="product-card">
      {isAdmin && (
  <div className="admin-actions">
    <button
      className="admin-btn edit"
      onClick={() => setOpenEdit(true)}
      type="button"
    >
      Editar
    </button>

    <button
      className="admin-btn delete"
      onClick={handleDelete}
      type="button"
    >
      Eliminar
    </button>
   </div>
  )}


      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <p classNameName="price">{product.price} €</p>

      <button onClick={() => addToCart(product)}>
        Añadir al carrito
      </button>

      <ProductModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        onSubmit={handleEdit}
        initialProduct={product}
        mode="edit"
      />
    </div>
  );
}





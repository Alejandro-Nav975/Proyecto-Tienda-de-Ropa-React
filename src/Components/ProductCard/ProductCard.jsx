import { Link } from "react-router-dom";
import { useState } from "react";

import useCart from "../../features/cart/useCart";
import { useAuth } from "../../features/auth/useAuth";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../../store/productsSlice";

import ProductModal from "../ProductModal/ProductModal";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const dispatch = useDispatch();

  const [openEdit, setOpenEdit] = useState(false);

  const handleDelete = () => {
    const ok = confirm(`¿Eliminar "${product.title}"?`);
    if (!ok) return;
    dispatch(deleteProduct(product.id));
  };

  return (
    <div className="product-card">
      {user?.role === "admin" && (
        <div className="admin-actions">
          <button
            type="button"
            className="admin-btn"
            onClick={() => setOpenEdit(true)}
          >
            Editar
          </button>

          <button
            type="button"
            className="admin-btn"
            onClick={handleDelete}
          >
            Eliminar
          </button>
        </div>
      )}

      <Link
        to={`/products/${product.id}`}
        className="product-link"
      >
        <img
          src={product.image}
          alt={product.title}
        />
      </Link>

      <h3 className="product-title">{product.title}</h3>

      <p className="product-description">
        {product.description}
      </p>

      <div className="product-footer">
        <span className="product-price">
          {product.price} €
        </span>

        <button
          type="button"
          onClick={() => addToCart(product)}
        >
          Añadir al carrito
        </button>
      </div>

      {user?.role === "admin" && (
        <ProductModal
          isOpen={openEdit}
          onClose={() => setOpenEdit(false)}
          initialProduct={product}
          mode="edit"
        />
      )}
    </div>
  );
}

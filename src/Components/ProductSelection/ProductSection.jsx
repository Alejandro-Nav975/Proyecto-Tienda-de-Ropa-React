import React, { useState, useEffect } from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductSelection.css";

import useProducts from "../../features/UseProducts";
import {useAuth} from "../../features/auth/useAuth";
import ProductModal from "../ProductModal/ProductModal";

function ProductsSection() {
  const { products, loading, error, createProduct, getProducts } = useProducts();
  const { isAdmin } = useAuth();

  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  const handleCreate = async (payload) => {
    await createProduct(payload);
    setOpenCreate(false);
  };

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <p style={{ color: "crimson" }}>{error}</p>;
  }

  return (
    <>
      <div className="products-section">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {isAdmin && (
        <button
          className="fab-add"
          onClick={() => setOpenCreate(true)}
        >
          + Add New Product
        </button>
      )}

      <ProductModal
        isOpen={openCreate}
        onClose={() => setOpenCreate(false)}
        onSubmit={handleCreate}
        initialProduct={null}
        mode="create"
      />
    </>
  );
}

export default ProductsSection;



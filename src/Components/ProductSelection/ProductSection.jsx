import React, { useState, useEffect } from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductSelection.css";
import useProducts from "../../features/UseProducts";
import useAuth from "../../features/useAuth";
import ProductModal from "../ProductModal/ProductModal";

function ProductsSection() {
  const { products, loading, error, createProduct, getProducts } = useProducts();

  useEffect(() => {
  getProducts();
}, [getProducts]);


  const { isAdmin } = useAuth();
  const [openCreate, setOpenCreate] = useState(false);

  const handleCreate = async (payload) => {
    await createProduct(payload);
    setOpenCreate(false);
  };

  if (loading) {
    return (
      <div className="products-section">
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-section">
        <p style={{ color: "crimson" }}>{error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="products-section">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

        {isAdmin && (
          <button className="fab-add" onClick={() => setOpenCreate(true)}>
            + Add New Product
          </button>
        )}
      </div>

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



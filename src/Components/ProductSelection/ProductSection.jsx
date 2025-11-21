import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductSelection.css";          
import data from "../fakeAPI/data.json";


function ProductsSection() {
  return (
    <div className="products-section">
      {data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductsSection;


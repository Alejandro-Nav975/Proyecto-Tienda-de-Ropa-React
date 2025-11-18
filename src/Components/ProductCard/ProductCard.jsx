import React from "react";
import "./ProductCard.css";

const placeholder = "/placeholder.svg";

export default function ProductCard({ product }) {
  const { title, description, price } = product;

  // Permite URLs remotas o rutas locales desde /public
  const src = (product.image ?? "").trim() || placeholder;

  const onImgError = (e) => {
    if (e.currentTarget.src.endsWith(placeholder)) return;
    e.currentTarget.src = placeholder;
  };

  return (
    <article className="product-card">
      <figure className="product-media">
        <img
          className="product-image"
          src={src}
          alt={title}
          loading="lazy"
          onError={onImgError}
          width={480}
          height={360}
        />
      </figure>

      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-description">{description}</p>
      </div>

      <div className="product-footer">
        <span className="product-price">${price}</span>
        <button className="cta" type="button" aria-label={`Añadir ${title} al carrito`}>
          Añadir
        </button>
      </div>
    </article>
  );
}



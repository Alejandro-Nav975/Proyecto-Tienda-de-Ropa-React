import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Producto no encontrado");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Cargando producto...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/">Volver a la tienda</Link>
      </div>
    );
  }

  if (!product) {
    return <p>Producto no disponible</p>;
  }

  return (
    <div className="product-details">

      <Link to="/" style={{ display: "inline-block", marginBottom: "1rem" }}>
        ← Volver a la tienda
      </Link>

      <h2>{product.title}</h2>

      <img
        src={product.image}
        alt={product.title}
        style={{ maxWidth: "300px", display: "block", marginBottom: "1rem" }}
      />

      <p>{product.description}</p>

      <p>
        <strong>Precio:</strong> {product.price} €
      </p>

      <p>
        <strong>Categoría:</strong> {product.category}
      </p>

    </div>
  );
}

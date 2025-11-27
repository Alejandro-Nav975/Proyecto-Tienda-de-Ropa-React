import { useEffect, useMemo, useState } from "react";
import { ProductsContext } from "../contexts/ProductContext";

const BASE_URL = "http://localhost:3001/products";

export default function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(BASE_URL);
      if (!res.ok) throw new Error("Error cargando productos");
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      setError(e.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (product) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      if (!res.ok) throw new Error("Error creando producto");
      const created = await res.json();
      setProducts((prev) => [...prev, created]);
      return created;
    } catch (e) {
      setError(e.message ?? "Error desconocido");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, patch) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Error actualizando producto");
      const updated = await res.json();
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? updated : p))
      );
      return updated;
    } catch (e) {
      setError(e.message ?? "Error desconocido");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error eliminando producto");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      return true;
    } catch (e) {
      setError(e.message ?? "Error desconocido");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
      fetchProducts,
      createProduct,
      updateProduct,
      deleteProduct,
    }),
    [products, loading, error]
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

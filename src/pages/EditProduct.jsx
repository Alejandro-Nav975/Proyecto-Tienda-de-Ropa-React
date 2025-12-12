
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductForm from "../Components/forms/ProductForm";
import { updateProduct, selectProducts } from "../store/productsSlice";

export default function EditProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = useSelector(selectProducts);
  const product = products.find(p => String(p.id) === String(id));

  if (!product) return <p>Producto no encontrado</p>;

  const handleEditProduct = (data) => {
    dispatch(updateProduct({ id: product.id, changes: data }));
  };

  return (
    <ProductForm initialData={product} onSubmit={handleEditProduct} />
  );
}









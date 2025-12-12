
import { useDispatch } from "react-redux";
import ProductForm from "../Components/forms/ProductForm";
import { createProduct } from "../store/productsSlice";

export default function AddProduct() {
  const dispatch = useDispatch();

  const handleAddProduct = (data) => {
    dispatch(createProduct(data));
  };

  return (
    <ProductForm onSubmit={handleAddProduct} />
  );
}








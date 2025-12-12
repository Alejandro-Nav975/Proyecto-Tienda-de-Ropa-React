import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  createProduct as createProductThunk,
  updateProduct as updateProductThunk,
  deleteProduct as deleteProductThunk,
  selectProducts,
  selectProductsLoading,
  selectProductsError,
} from "../store/productsSlice";

const useProducts = () => {
  const dispatch = useDispatch();

  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  const getProducts = useCallback(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const createProduct = useCallback((data) => {
    dispatch(createProductThunk(data));
  }, [dispatch]);

  const updateProduct = useCallback((id, changes) => {
    dispatch(updateProductThunk({ id, changes }));
  }, [dispatch]);

  const deleteProduct = useCallback((id) => {
    dispatch(deleteProductThunk(id));
  }, [dispatch]);

  return {
    products,
    loading,
    error,
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };
};

export default useProducts;




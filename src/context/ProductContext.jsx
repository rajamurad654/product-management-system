import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://dummyjson.com/products");
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id != id));
    }
  };

  const addProduct = (newP) => {
    setProducts((prev) => [newP, ...prev]);
  };

  const updateProduct = (updatedP) => {
    setProducts((prev) => {
      const newArray = prev.map((p) =>
        String(p.id) === String(updatedP.id) ? updatedP : p,
      );
      return [...newArray];
    });
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        searchTerm,
        setSearchTerm,
        deleteProduct,
        addProduct,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

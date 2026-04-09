import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext.jsx";

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addProduct, updateProduct, products } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    rating: "",
    stock: "",
    thumbnail: "",
  });

  useEffect(() => {
    if (id) {
      const existing = products.find((p) => String(p.id) === String(id));
      if (existing) setFormData(existing);
    }
  }, [id, products]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalProduct = {
      ...formData,
      id: id ? Number(id) : Date.now(),
      thumbnail: formData.thumbnail || "https://via.placeholder.com/150",
    };

    if (id) {
      updateProduct(finalProduct);
      alert("Local Update Successful!");
    } else {
      addProduct(finalProduct);
      alert("Local Add Successful!");
    }

    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-2xl rounded-2xl border border-blue-100">
      <h2 className="text-2xl font-black text-blue-600 mb-6">
        {id ? "📝 Edit Product" : "➕ Add Product"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-bold mb-1 italic">
              Rating (1-5)
            </label>
            <input
              type="number"
              step="0.1"
              max="5"
              placeholder="e.g. 4.5"
              className="w-full p-2 border rounded-xl outline-none focus:border-blue-500"
              value={formData.rating}
              onChange={(e) =>
                setFormData({ ...formData, rating: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-1 italic">
              Stock Count
            </label>
            <input
              type="number"
              placeholder="e.g. 50"
              className="w-full p-2 border rounded-xl outline-none focus:border-blue-500"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-bold mb-1 italic">
            Category
          </label>
          <input
            type="text"
            placeholder="e.g. Smartphones"
            className="w-full p-2 border rounded-xl outline-none focus:border-blue-500"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          />
        </div>
        <input
          className="w-full p-3 border rounded-xl"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <input
          className="w-full p-3 border rounded-xl"
          placeholder="Price"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
        <textarea
          className="w-full p-3 border rounded-xl"
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          required
        />
        <input
          className="w-full p-3 border rounded-xl"
          placeholder="Image URL"
          value={formData.thumbnail}
          onChange={(e) =>
            setFormData({ ...formData, thumbnail: e.target.value })
          }
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition"
        >
          {id ? "Update Now" : "Create Now"}
        </button>
      </form>
    </div>
  );
};
export default ProductForm;

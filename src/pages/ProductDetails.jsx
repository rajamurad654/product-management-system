import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext.jsx";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useContext(ProductContext);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      axios
        .get(`https://dummyjson.com/products/${id}`)
        .then((res) => setProduct(res.data));
    }
  }, [id, products]);

  if (!product)
    return <div className="text-center mt-20 font-bold">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-3xl shadow-2xl overflow-hidden">
      <Link to="/" className="text-blue-600 font-bold hover:underline">
        ← Back to Products
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mt-6">
        <div className="md:w-1/2">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full rounded-2xl shadow-md"
          />
        </div>

        <div className="md:w-1/2 space-y-4">
          <h1 className="text-4xl font-black text-gray-800">{product.title}</h1>
          <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
            {product.category}
          </span>
          <p className="text-3xl font-bold text-blue-600">${product.price}</p>
          <p className="text-gray-600 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="border-t pt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm italic">Rating</p>
              <p className="font-bold text-yellow-500">⭐ {product.rating}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm italic">Stock Status</p>
              <p className="font-bold text-green-600">
                {product.stock} items left
              </p>
            </div>
          </div>

          <Link to={`/edit/${product.id}`} className="block">
            <button className="w-full bg-yellow-400 text-white font-bold py-3 rounded-xl hover:bg-yellow-500 transition shadow-lg">
              Edit This Product
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

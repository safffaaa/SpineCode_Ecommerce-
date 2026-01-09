import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ShoppingCart, Star } from "lucide-react";

function ProductDetail() {
  const { id } = useParams(); // ✅ dynamic id
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/products/${id}`) // ✅ FIXED
      .then((res) => {
        console.log("Product API Response 👉", res.data);
        setProduct(res.data); // backend returns single product
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
      });
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading product...
      </div>
    );
  }

  return (
    <div className="bg-[#f7eee8] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-[100px] py-12 grid grid-cols-2 gap-10">
        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[400px] object-cover rounded-lg"
        />

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-semibold mb-4">{product.name}</h1>

          <p className="text-orange-500 text-xl font-bold mb-2">
            ₹{product.price}
          </p>

          <div className="flex items-center gap-2 text-gray-600 mb-4">
            <Star size={16} className="text-orange-400" />
            {product.rating}
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <button
            onClick={() => navigate("/order-success")}
            className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition"
          >
            <ShoppingCart size={18} />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

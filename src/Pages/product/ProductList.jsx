import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading products...
      </div>
    );
  }

  return (
    <div className="bg-[#f7eee8] min-h-screen">
      {/* ================= TOP BANNER ================= */}
      <div className="max-w-[1280px] mx-auto px-[100px] py-[12px]">
        <div className="h-[420px]">
          <img
            src="/kids.png" // make sure it's in public/
            alt="Products Banner"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>

      {/* ================= PRODUCTS ================= */}
      <div className="max-w-[1280px] mx-auto px-[100px] py-10">
        <h2 className="text-center text-2xl text-[#E55329] mb-8">
          Explore our products
        </h2>

        <div className="grid grid-cols-4 gap-[10px]">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-lg p-4 shadow hover:shadow-md transition"
            >
              {/* IMAGE */}
              <img
                src={product.images?.[0] || product.image || "/placeholder.png"}
                alt={product.name}
                className="w-full h-40 object-cover rounded cursor-pointer"
                onClick={() => navigate(`/products/${product._id}`)}
              />

              {/* NAME */}
              <h3
                className="mt-3 text-sm font-medium cursor-pointer hover:text-[#E55329]"
                onClick={() => navigate(`/products/${product._id}`)}
              >
                {product.name}
              </h3>

              <p className="text-orange-500 font-semibold mt-1">
                ₹{product.price}
              </p>

              <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
                <Star size={14} className="text-orange-400" />
                {product.rating}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-[100px] py-[12px]">
        <div className="h-[420px]">
          <img
            src="/banner2.png"
            alt="Second Banner"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}

export default ProductList;

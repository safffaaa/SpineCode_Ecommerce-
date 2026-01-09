import { useEffect, useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function ProductListPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  // ================= DELETE PRODUCT =================
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${productId}`);

      // Remove product from UI instantly
      setProducts((prevProducts) =>
        prevProducts.filter((p) => p._id !== productId)
      );
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Loading products...</div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-semibold">Products</h1>

        <button
          onClick={() => navigate("/admin/addProducts")}
          className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-[#f9f7fb] text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">SI.No</th>
              <th className="px-4 py-3 text-left">Image</th>
              <th className="px-4 py-3 text-left">Product Name</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Stock</th>
              <th className="px-4 py-3 text-left">Delete</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No products found
                </td>
              </tr>
            )}

            {products.map((product, index) => (
              <tr key={product._id} className="border-t hover:bg-[#faf8ff]">
                {/* SI.NO */}
                <td className="px-4 py-3">{index + 1}</td>

                {/* IMAGE */}
                <td className="px-4 py-3">
                  <img
                    src={
                      product.images?.[0] || product.image || "/placeholder.png"
                    }
                    alt={product.name}
                    className="h-10 w-10 object-cover rounded"
                  />
                </td>

                {/* NAME */}
                <td className="px-4 py-3 font-medium">{product.name}</td>

                {/* PRICE */}
                <td className="px-4 py-3">₹{product.price}</td>

                {/* STOCK */}
                <td className="px-4 py-3">{product.stock ?? "-"}</td>

                {/* DELETE */}
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="flex items-center gap-1 text-red-500 hover:text-red-600"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

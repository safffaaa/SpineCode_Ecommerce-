import { useEffect } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function SuccessPage() {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      icon: "success",
      title: "Order Placed Successfully!",
      text: "Thank you for your purchase. Your order is being processed.",
      confirmButtonColor: "#f97316", // orange theme
      confirmButtonText: "Continue Shopping",
    }).then(() => {
      navigate("/products"); // redirect after clicking OK
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7eee8]">
      {/* Fallback UI (in case alert is blocked) */}
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <h1 className="text-2xl font-semibold mb-4 text-green-600">
          Order Successful 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Your order has been placed successfully.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

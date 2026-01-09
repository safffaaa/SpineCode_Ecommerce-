import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <img
        src="/Home.png"
        alt="Home"
        className="max-w-md w-full object-contain"
      />

      <button
        onClick={() => navigate("/products")}
        className="absolute bottom-10 right-10 text-orange-400 hover:text-orange-500 transition"
      >
        <ArrowRight size={22} strokeWidth={1.5} />
      </button>
    </div>
  );
}

export default Home;

import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

function Navbar() {
  return (
    <header className="w-full bg-[#f7eee8] border-b border-gray-300">

      {/* CONTAINER (1280px, padding & gap as per Figma) */}
      <div
        className="
          max-w-[1280px]
          mx-auto
          flex
          flex-col
          gap-[20px]
          pt-[15px]
          pr-[100px]
          pb-[22px]
          pl-[100px]
        "
      >

        {/* TOP BAR */}
        <div className="flex justify-between items-center text-sm border-b border-gray-200 text-gray-700">
          <p className="text-blue-500">
            Welcome to Wonky online eCommerce store.
          </p>

          <div className="flex items-center gap-3 text-blue-900">
            <span>Follow us:</span>

            <Instagram className="w-4 h-4 text-blue-900 cursor-pointer hover:text-blue-900 transition" />
            <Facebook className="w-4 h-4 text-blue-900 cursor-pointer hover:text-blue-900 transition" />
            <Youtube className="w-4 h-4 text-blue-900 cursor-pointer hover:text-blue-900 transition" />
          </div>
        </div>

        {/* MAIN NAVBAR */}
        <div className="relative flex items-center">

          {/* LOGO */}
          <Link to="/">
            <img
              src="/logo.svg"
              alt="Wonky Logo"
              className="h-10"
            />
          </Link>

          {/* CENTER SEARCH */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[400px] ">
            <input
              type="text"
              placeholder="Search here"
              className="
                w-full
                px-4
                py-2
                rounded-md
                border
                text-sm
                focus:outline-none
                focus:ring-2
                focus:ring-orange-400
              "
            />
          </div>

        </div>

      </div>
    </header>
  );
}

export default Navbar;

import React from "react";

function Footer() {
  return (
    <footer className="bg-orange-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold mb-3">kidsy</h2>
          <p className="text-gray-200">
            Trendy and comfortable clothing for kids.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-gray-200">
            <li>New Arrivals</li>
            <li>Summer Wear</li>
            <li>Winter Wear</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-200">
            <li>Contact Us</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-gray-200">
            Email: support@kidsy.com
          </p>
          <p className="text-gray-200">
            Phone: +91 98765 43210
          </p>
        </div>

      </div>

      <div className="border-t border-orange-700 text-center py-4 text-xs text-gray-200">
        © 2026 kidsy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

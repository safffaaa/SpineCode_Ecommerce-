import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home/Home";
import ProductList from "./Pages/product/ProductList";
import PublicLayout from "./layouts/PublicLayout";
import ProductDetail from "./Pages/product/ProductDetail";
import ProductListPage from "./Pages/admin/ProductListPage";
import AddProduct from "./Pages/admin/AddProduct";
import Login from "./Pages/admin/Login";
import SuccessPage from "./Pages/product/SuccessPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Login />} />
      <Route element={<PublicLayout />}>
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/order-success" element={<SuccessPage />} />
        <Route path="/admin/products" element={<ProductListPage />} />
        <Route path="/admin/addProducts" element={<AddProduct />} />
      </Route>
    </Routes>
  );
}

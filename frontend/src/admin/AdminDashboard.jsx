import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminSidebar from "./components/AdminSidebar";
import ManageOrders from "./components/ManageOrders";
import ManageSections from "./components/ManageSections";
import ProductTable from "./components/ProductTable";
import CreateProductForm from "./components/CreateProductForm";

const AdminDashboard = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-6">
        <Routes>
          <Route path="orders" element={<ManageOrders />} />
          <Route path="manage-sections" element={<ManageSections />} />
          <Route path="products" element={<ProductTable />} />
          <Route path="create-product" element={<CreateProductForm />} />
          <Route
            path="*"
            element={<h1 className="text-2xl font-bold">Welcome Admin 👋</h1>}
          />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;

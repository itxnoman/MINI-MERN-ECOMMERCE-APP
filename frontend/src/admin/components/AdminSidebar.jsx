import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <ul className="space-y-3">
        <li>
          <Link to="/admin/dashboard" className="hover:text-gray-300">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/manage-sections" className="hover:text-gray-300">
            Manage Sections
          </Link>
        </li>
        <li>
          <Link to="/admin/products" className="hover:text-gray-300">
            Manage Products
          </Link>
        </li>

        {/* ✅ yahan add karo */}
        <li>
          <Link to="/admin/orders" className="hover:text-gray-300">
            Manage Orders
          </Link>
        </li>
        <li>
          <Link to="/admin/create-product" className="hover:text-gray-300">
            Create Product
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;

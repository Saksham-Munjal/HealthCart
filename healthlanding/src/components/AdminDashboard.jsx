import React from 'react';
import { isAdmin } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  if (!isAdmin()) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">Admin role required. <button onClick={() => navigate('/login')} className="text-green-600 hover:underline">Login as Admin</button></p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Admin Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Manage Products</h3>
            <p className="text-gray-600 mb-4">Add, edit, or delete products.</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
              Add New Product
            </button>
            {/* Real integration: Add a form here for POST to /api/products, and a list with DELETE buttons */}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">View Orders</h3>
            <p className="text-gray-600 mb-4">Monitor and update order status.</p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300">
              View All Orders
            </button>
            {/* Real: Fetch and display from /api/orders */}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">User  Management</h3>
            <p className="text-gray-600 mb-4">Manage user roles and accounts.</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-300">
              Manage Users
            </button>
            {/* Real: Fetch users from /api/users, with role update options */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
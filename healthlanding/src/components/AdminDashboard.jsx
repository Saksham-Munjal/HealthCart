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
    <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Admin Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Manage Products</h3>
            <p className="text-gray-600  dark:text-white mb-4">Add, edit, or delete products.</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
              onClick={() => navigate('/admin/products')}>
              
              Go to Products
            </button>
          
          </div>
          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Manage Quotes & Orders</h3>
            <p className="text-gray-600  dark:text-white mb-4">Monitor and update quotes & orders.</p>
             <button
            onClick={() => navigate('/admin/quotes')}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
              >
               Manage Quotes
</button>

<button
            onClick={() => navigate('/admin/orders')}
            className="bg-green-600 ml-2 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
              >
               Manage Orders
</button>
            
          </div>
          <div className="  bg-white  dark:bg-gray-700 p-6 rounded-xl shadow-md ">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">User  Management</h3>
            <p className="text-gray-600 dark:text-white mb-4">Manage user roles and accounts.</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-300"
              onClick={() => navigate('/admin/users')}>
              
              Manage Users
            </button>

            

           
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-green-500 dark:bg-gray-800  text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">HealthCart</h3>
            <p className="text-white">Your one-stop shop for health products. Stay healthy, stay happy!</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white dark:hover:text-green-500">Home</Link></li>
              <li><Link to="/products" className="text-white dark:hover:text-green-500">Products</Link></li>
              <li><Link to="/login" className="text-white dark:hover:text-green-500">Login</Link></li>
              <li><Link to="/register" className="text-white dark:hover:text-green-500">Register</Link></li>
              <li><Link to="/about" className="dark:hover:text-green-500">About Us</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-white">Email: support@healthcart.com</p>
            <p className="text-white">Phone: +91 - 1111111111</p>
            <Link to="/privacy-policy" className="dark:hover:text-green-500">Privacy Policy</Link>
          </div>
        </div>
        <div className="mt-8 border-t border-white pt-4 text-center">
          <p className="text-white">&copy; 2025 HealthCart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

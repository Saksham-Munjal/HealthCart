import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRole, getToken, logout, getCart } from '../utils/auth';  // Your auth utils

const Navbar = () => {
  const role = getRole();
  const navigate = useNavigate();
  const cartCount = getCart().length;  // Get cart items
  const [isOpen, setIsOpen] = React.useState(false);  // State for mobile menu

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-green-600">
              HealthCart
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-4">
              {role && (
                <>
                  <Link to="/products" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                    Products
                  </Link>
                  <Link to="/cart" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium relative">
                    Cart ({cartCount})
                  </Link>
                  {role === 'admin' && (
                    <Link to="/admin" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                      Admin Dashboard
                    </Link>
                  )}
                  <button onClick={handleLogout} className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                    Logout
                  </button>
                </>
              )}
              {!role && (
                <Link to="/login" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                  Login
                </Link>
              )}
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {role && (
                <>
                  <Link to="/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-200">
                    Products
                  </Link>
                  <Link to="/cart" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-200">
                    Cart ({cartCount})
                  </Link>
                  {role === 'admin' && (
                    <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-200">
                      Admin Dashboard
                    </Link>
                  )}
                  <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-200">
                    Logout
                  </button>
                </>
              )}
              {!role && (
                <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-200">
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
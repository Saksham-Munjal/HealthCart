import React, { useState, useEffect } from 'react';
import { Link, useNavigate,useLocation } from 'react-router-dom';
import {  logout,getCart } from '../utils/auth';
import { toggleTheme,loadTheme} from '../utils/theme';
import {  Package,  LogOut,LogIn,  Building2,ShoppingCart,Home} from "lucide-react";

const Navbar = () => {
  const [userRole, setUserRole] = useState(localStorage.getItem('role') || null);
  const [username, setUsername] = useState(localStorage.getItem('username') || '');
  const [cartCount, setCartCount] = useState(getCart().length);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false); 
  }, [location.pathname]);

  useEffect(() => {
    loadTheme();
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const handleToggle = () => {
    toggleTheme();
    setIsDark(document.documentElement.classList.contains("dark"));
  };


  useEffect(() => {
    const handleRoleUpdate = () => {
  setUserRole(localStorage.getItem('role'));
    setUsername(localStorage.getItem('username') || '');
  };
  window.addEventListener('roleUpdated', handleRoleUpdate);
  window.addEventListener('userUpdated', handleRoleUpdate);
  return () => {
    window.removeEventListener('roleUpdated', handleRoleUpdate);
    window.removeEventListener('userUpdated', handleRoleUpdate);
  };
}, []);


  useEffect(() => {
    const updateCartCount = () => setCartCount(getCart().length);
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const handleLogout = async () => {
    await logout(); 
    window.dispatchEvent(new Event('roleUpdated'));
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-green-600 dark:text-white   ">HealthCart</Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-4">
              <button onClick={handleToggle} className="text-gray-700 dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">{isDark ? "🌙" : "🌞"}</button>
              {userRole ? (
                <>
                <Link to="/about" className="flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">
                 <Building2 className="w-5 h-5" />
                  <span>About</span>
                </Link>

                  <Link to="/products" className="flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">
                  <Package className="w-5 h-5" />
                  <span>Products</span>
                  </Link>

                  <Link to="/cart" className= "flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium relative">
                    <ShoppingCart className="w-5 h-5" />
                    <span >Cart ({cartCount})</span>
                    </Link> 

                    <Link
                    to="/my-orders"
                    className="flex items-center gap-2 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium"
                    >
                  <Home className="w-5 h-5" />
                  <span>My Orders</span>
                  </Link> 
                  
                  {userRole === 'admin' && (
                    <Link to="/admin" className="flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">
                      Admin Dashboard
                      </Link>
                  )}
                 
                 {username && (
                 <span
                 className="text-gray-700 dark:text-white px-3 py-2 text-sm font-medium max-w-[120px] truncate"
                 title={username} 
                  >
                👤 {username.length > 12 ? username.slice(0, 12) + "…" : username}
                  </span>
               )}


                  <button onClick={handleLogout} className="flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200 dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                    </button>
                </>
              ) : (
                <Link to="/login" className="flex items-center gap-2 text-gray-700  dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">
                  <LogIn className="w-5 h-5" />
                  <span>Login</span>
                  </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-green-400 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                 <button onClick={handleToggle} className="text-gray-700 dark:text-white hover:bg-gray-200  dark:hover:bg-green-400 px-3 py-2 rounded-md text-sm font-medium">{isDark ? "🌙" : "🌞"} Change theme</button>
              {userRole ? (
                <>
                 <Link to="/about" className="flex items-center gap-2  px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                 <Building2 className="w-5 h-5" />
                  <span>About</span>
                </Link>

                  <Link to="/products" className=" flex items-center gap-2  px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                   <Package className="w-5 h-5" />
                   <span>Products</span>
                  </Link>

                  <Link to="/cart" className=" flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Cart ({cartCount})
                    </span>
                  </Link> 

                 <Link
                 to="/my-orders"
                className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-green-400"
                >
                 <Home className="w-5 h-5" />
                <span>My Orders</span>
                </Link> 

                  {userRole === 'admin' && (
                    <Link to="/admin" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                      Admin Dashboard</Link>
                  )}

                  
                 {username && (
                 <span
                 className="text-gray-700 dark:text-white px-3 py-2 text-sm font-medium max-w-[120px] truncate"
                 title={username} 
             >
            👤 {username.length > 12 ? username.slice(0, 12) + "…" : username}
                  </span>
                  )}


                  <button onClick={handleLogout} className=" flex items-center gap-2 
                   px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                    <LogOut className="w-5 h-5 inline-block mr-2" />
                    <span>Logout</span>
                    </button>
                </>
              ) : (
                <Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-white hover:bg-gray-200">
                  <LogIn className="w-5 h-5 inline-block mr-2" />
                  <span>Login</span>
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

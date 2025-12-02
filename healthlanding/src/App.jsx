import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer ,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Products from './components/Products';
import Cart from './components/Cart';
import AdminDashboard from './components/AdminDashboard';
import Register from './components/Register';
import ProductDetail from './components/ProductDetail';
import { useEffect } from 'react';
import { loadTheme } from './utils/theme';
import AdminOrders from './components/AdminOrders';
import AdminProducts from './components/AdminProducts';
import AdminUsers from './components/AdminUsers';
import UserOrders from './components/UserOrders';
import QuoteRequest from './components/QuoteRequest';
import AdminQuotes from './components/AdminQuotes';
import BulkOrder from './components/BulkOrder';
import About from './components/About';
import PrivacyPolicy from './components/PrivacyPolicy';
import Contact from './components/Contact';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import VerifyOtp from './components/VerifyOtp';


function App() {

    useEffect(() => {
    loadTheme();
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar />  
        <Routes>
          <Route path="/" element={<LandingPage />} />  
          <Route path="/login" element={<Login />} />  
          <Route path="/products" element={<Products />} />  
          <Route path="/admin" element={<AdminDashboard />} /> 
          <Route path="/cart" element={<Cart />} /> 
          <Route path="/register" element={<Register />} />
          <Route path ="/product/:id" element={<ProductDetail/>}/>
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/users" element={<AdminUsers/>} />
          <Route path="/my-orders" element={<UserOrders />} />
          <Route path="/quote" element={<QuoteRequest />} />
          <Route path="/admin/quotes" element={<AdminQuotes />} />
          <Route path="/bulk-order" element={<BulkOrder />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          



         
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Page Not Found</h2>
                <a href="/" className="text-green-600 hover:underline">Go Home</a>
              </div>
            </div>
          } />
        </Routes>

      <ToastContainer
          position="top-left"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </div>
    </Router>
  );
}

export default App;
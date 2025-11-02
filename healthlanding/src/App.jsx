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
          <Route path="/cart" element={<Cart />} />  
          <Route path="/admin" element={<AdminDashboard />} /> 
          <Route path="/register" element={<Register />} />
          <Route path ="/product/:id" element={<ProductDetail/>}/>
          <Route path="/admin/orders" element={<AdminOrders />} />
         
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
                <a href="/" className="text-green-600 hover:underline">Go Home</a>
              </div>
            </div>
          } />
        </Routes>

      <ToastContainer
          position="top-center"
          autoClose={3000}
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
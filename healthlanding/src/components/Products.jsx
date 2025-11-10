import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';  
import api from '../utils/api';
import { addToCart } from '../utils/auth';
import { toast } from 'react-toastify';

const Products = () => {
  const navigate = useNavigate(); 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to fetch products');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleImageClick = (product) => {
    console.log('Clicked product ID:', product._id);  
    navigate(`/product/${product._id}`);
  };

  const handleRequestQuote = (product) => {
    navigate(`/quote`, { state: { product } });
    toast.info(`Requesting quote for ${product.name}`);
  }

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-48 object-cover cursor-pointer" 
                onClick={() => handleImageClick(product)}  
                onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found'; }}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{product.name}</h3>
                <p className="text-2xl font-bold text-green-600 mb-4">${product.price}</p>
                <button
                  onClick={() => handleRequestQuote(product)}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 font-medium"
                >
                  Request Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

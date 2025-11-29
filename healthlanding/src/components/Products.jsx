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
        <div className="space-y-8">
          {products.map((product) => (
            <div key={product._id} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition border border-gray-200 dark:border-gray-700 flex flex-col md:flex-row gap-5">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full md:w-48 h-48 object-cover rounded-lg cursor-pointer hover:scale-105 transition duration-300" 
                onClick={() => handleImageClick(product)}  
                onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found'; }}
              />
              <div className="flex-1 w-full ">
                <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white cursor-pointer hover:text-green-600">
                  {product.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-lg  leading-relaxed">
            {product.description || "High-quality product available for bulk orders."}
          </p>
                <p className="text-green-600 font-semibold text-xl mt-3">
                  ₹{product.price}
                  </p>
                  </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <button
                  onClick={() => handleRequestQuote(product)}
                  className="mt-4 w-full sm:w-auto bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">
                    Request Quote
                </button>

                <button 
                onClick={()=> addToCart(product)}
                className='mt-4 w-full sm:w-auto bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition'>
                  Add to Cart
                </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;

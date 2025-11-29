import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { addToCart } from '../utils/auth';

const ProductDetail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const zoomRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [backgroundPosition, setBackgroundPosition] = useState('center');


  const handleMouseMove = (e) => {
    const { left, top, width, height } = zoomRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setBackgroundPosition(`${x}% ${y}%`);
  };

  const handleMouseEnter = () => setIsHovering(true);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setBackgroundPosition('center');
  };

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get('/products');
        const foundProduct = res.data.find((p) => p._id === id);
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('API Error:', err);
        setError('Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

    const handleRequestQuote = () => {
    navigate("/quote", { state: { product } });
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>No product found</p>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="mb-4 text-green-600 hover:underline"
        >
          ← Back to Products
        </button>

        <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md overflow-hidden  flex flex-col md:flex-row gap-6 p-6">

          <div
            ref={zoomRef}
            onMouseMove={isHovering ? handleMouseMove : null}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-full md:w-1/2 border border-green-200 dark:border-gray-600 rounded-md shadow-lg overflow-hidden bg-cover "
            style={{
              backgroundImage: `url(${product.image})`,
              backgroundSize: isHovering ? '200%' : 'cover',
              backgroundPosition: backgroundPosition,
              transition: 'background-size 0.3s ease, background-position 0.1s ease',
              height: '350px', 
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full opacity-0"
            />
          </div>  

          {/* Product Info */}
          <div className="p-8">
            <h1 className="text-3xl dark:text-white font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-green-600 mb-4">
              ${product.price}
            </p>
             <p className="text-gray-600 dark:text-gray-300 mt-2 text-lg  leading-relaxed">
            {product.description || "High-quality product available for bulk orders."}
          </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-4">
              <button
            onClick={()=> addToCart(product)}
             className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition"
            >
            Add to Cart
           </button>

           <button
            onClick={() => navigate('/cart')}
            className="bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-800 transition"
              >
            View Cart
            </button>

              <button
                onClick={handleRequestQuote}
                className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-800 transition duration-300 font-medium w-full sm:w-auto"
              >
                Request Quote
              </button>

              <button
              onClick={()=>
                navigate("/bulk-order", {state: {product} })
              }
              className="bg-red-600 text-white py-3 px-5 rounded-lg hover:bg-red-700 transition 
                           w-full sm:w-auto">
                Bulk Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

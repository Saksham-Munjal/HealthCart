// import React, { useState, useEffect } from 'react';
// import { getCart, clearCart } from '../utils/auth';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import axios from 'axios';

// const Cart = () => {
//   const [cart, setCart] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     setCart(getCart());
//   }, []);

//   const total = cart.reduce((sum, item) => sum + item.price, 0);


//   const handleRemoveItem = (cartId) => {
//     const updatedCart = cart.filter(item => item.cartId !== cartId);
//     localStorage.setItem('cart', JSON.stringify(updatedCart));


//     window.dispatchEvent(new Event('cartUpdated'));

//     setCart(updatedCart);

//     toast.info('Item removed from cart');
//   };

//   const handleCheckout = () => {
//     if(cart.length === 0) {
//       toast.warn('Your cart is empty !');
//       return;
//     }
//     try {
//     const total = cart.reduce((sum, item) => sum + item.price, 0);


//     const response =  axios.post(
//       "http://localhost:8080/api/orders",
//       {
//         items: cart.map((item) => ({
//           productId: item._id,
//           name: item.name,
//           price: item.price,
//           quantity: 1,
//         })),
//         total,
//       },
//       {
//         withCredentials: true, 
//       }
//     );

//     toast.success(`Proceeding to checkout for $${total.toFixed(2)}`);
    
//     clearCart(); 
//     setCart([]);
//     navigate('/products');
//   }
//   catch (err) {
//     console.error("Checkout error:", err.response?.data || err.message);
//     toast.error(err.response?.data?.msg || "Failed to place order");
//   }
//   };

//   if (cart.length === 0) {
//     return (
//       <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center">
//         <div className="max-w-7xl mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Shopping Cart</h2>
//           <p className="text-lg text-gray-600 dark:text-gray-300">
//             Your cart is empty.{' '}
//             <a href="/products" className="text-green-600 hover:underline">Start shopping</a>
//           </p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="py-16 bg-gray-50 dark:bg-gray-900">
//       <div className="max-w-4xl mx-auto px-4 ">
//         <h2 className="text-3xl font-bold mb-8 text-gray-900  dark:text-white">Shopping Cart</h2>

//         <ul className="space-y-4 mb-8">
//           {cart.map((item) => (
//             <li key={item.cartId} className="flex justify-between items-center p-4 bg-gray-900 dark:bg-gray-700 rounded-lg shadow-sm border">
//               <div>
//                 <span className="font-medium text-gray-50 dark:text-white">{item.name}</span>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <p className="text-lg font-semibold text-green-600">${item.price}</p>
//                 <button
//                   onClick={() => handleRemoveItem(item.cartId)}
//                   className="text-red-600 hover:underline text-sm"
//                 >
//                   Discard
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ul>

//         <div className="bg-gray-900 dark:bg-gray-700 p-6 rounded-lg shadow-md border-t">
//           <div className="flex justify-between items-center mb-6">
//             <span className="text-xl font-semibold text-white dark:text-white">Total: ${total.toFixed(2)}</span>
//           </div>
//           <button
//             onClick={handleCheckout}
//             className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 font-semibold"
//           >
//             Proceed to Checkout
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Cart;

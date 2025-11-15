// import React,{useState,useEffect} from "react";
// import { toast } from "react-toastify";
// import axios from "axios";


// function UserOrders() {
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         // Fetch user orders from the backend API
//         const fetchOrders = async () => { 
//            try {
//         const res = await axios.get("http://localhost:8080/api/orders", {
//           withCredentials: true,
//         });
//                 setOrders(res.data);
//             } catch (error) {
//                 console.error("Error fetching orders:", error);
//                 toast.error("Failed to load orders. Please try again later.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchOrders();
//     }, []);

//     if (loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
//                 <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
//                     Loading your orders...
//                 </h1>
//             </div>
//         );
//     }   

//     const handleCancel = async (orderId) => {
//          if (!window.confirm("Are you sure you want to cancel this order?")) return;
//         try {
//             const res = await axios.put(
//                 `http://localhost:8080/api/orders/${orderId}/cancel`, 
//                 {}, 
//                     { 
//                 withCredentials: true 
//             });
//             toast.success(res.data.msg);
//             setOrders((prevOrders) =>
//                 prevOrders.map((order) =>
//                     order._id === orderId ? { ...order, status: 'cancelled' } : order
//                 )
//             );
//         } catch (error) {
//             console.error("Error cancelling order:", error);
//             toast.error("Failed to cancel order. Please try again later.");
//         }
//     };


//   return (
//     <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
//         <div className="max-w-6xl mx-auto px-4">
//             <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">My Orders

//             </h2>

//             <div className="space-y-6">
//                 {orders.length === 0 ? (
//                     <p className="text-gray-600 dark:text-gray-300">
//                         You have no orders yet.
//                         </p>
//                 ) : (
//                     orders.map(order => (
//                         <div key={order._id} 
//                         className= "bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md"
//                         >
//                             <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
//                                 Order ID: {order._id}
//                                 </h3>
//                                 <p className="text-gray-600 dark:text-gray-300">
//                                 <strong>Date:</strong>{" "}
//                                 {new Date(order.createdAt).toLocaleString()}
//                                  </p>
                            
//                             <p className="text-gray-600 dark:text-gray-300 mb-4">
//                                 <strong>Status:</strong>{" "}
//                                 <span
//                              className={`${
//                              order.status === "Delivered"
//                              ? "text-green-600"

//                             : order.status === "Cancelled"
//                              ? "text-red-600"

//                              : "text-yellow-500"
//                              } font-medium`}
//                              >
//                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                             </span>
//                                 </p>

//                                 <p className="text-gray-600 dark:text-gray-300 mb-2">
//                                 Total: ${order.total.toFixed(2)}
//                                 </p>

//                             <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white"
//                             >Items:
//                             </h4>
//                             <ul className="list-disc list-inside  text-gray-900 dark:text-white">
//                                 {order.items.map((item, index) => (
//                                     <li
//                                      key={`${order._id}-item-${index}`}>
//                                         {item.name} - ${item.price.toFixed(2)} x {item.quantity}
//                                     </li>
//                                 ))}
//                             </ul>
//                             {order.status === "pending" && (
                                
//                                 <button
//                                 onClick={() => handleCancel(order._id)}
//                                  className="mt-5 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-medium ">
//                                     Cancel Order
//                                 </button>
                                
//                             )}
//                         </div>
//                     ))
//                 )}  
//             </div>
//         </div>
//     </section>

//   );
// }
// export default UserOrders;
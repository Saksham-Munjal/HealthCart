import React, { use } from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify';


function AdminOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/orders", {
          withCredentials: true,
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err.response?.data || err);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await axios.put(`http://localhost:8080/api/orders/${orderId}/status`,
        { status: newStatus },
        { withCredentials: true }
      );
      toast.success(res.data.msg);
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
    }
    catch (err) {
      console.error("Error updating order status:", err.response?.data || err);
      toast.error("Failed to update order status");
    }
  };


    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">All Orders</h2>
            <div className="space-y-6">
                {orders.map(order => (
                    <div key={order._id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Order ID: {order._id}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-2">
  User: {order.userId?.username || order.userId?._id || "Unknown User"}
</p>

                        <p className="text-gray-600 dark:text-gray-300 mb-2">Total: ${order.total.toFixed(2)}</p>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          Status:
                        <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id,e.target.value)}
                            className="ml-2 p-1 border border-gray-300 rounded-md px-2 py-1 text-sm dark:bg-gray-700 dark:text-white"
                            >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                            </select>
                        </p>
                        <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Items:</h4>
                        <ul className="list-disc list-inside">
                            {order.items.map((item, index)  => (
                                <li
                                  key={`${order._id}-item-${index}`}
                                 className="text-gray-600 dark:text-gray-300"
                                 >
                                    {item.name} - ${item.price.toFixed(2)} x {item.quantity}    
                                </li>
                            ))}
                        </ul>
                    </div>      
                ))}
            </div>
        </div>
    </section>
    );
}
export default AdminOrders;
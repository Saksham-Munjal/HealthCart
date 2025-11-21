import React from "react";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";


function QuoteRequest({ productId, productName }) {
  const location = useLocation();
  const product = location.state?.product || {};
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    quantity: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/quotes", {
    ...formData, product}, {withCredentials: true});
        toast.success("Quote request submitted successfully!");
        setFormData({
          name: "",
          email: "",
            company: "",
            quantity: "",
            message: "",
        });
    } catch (err) { 
        console.error("Error submitting quote request:", err.response?.data || err);
        toast.error("Failed to submit quote request. Please try again.");
    }
  };

  return (
  <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-center mb-15 dark:text-white ">
        Request a Quote for {product.name || productName}
        </h2>
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
            <div className="mb-4">
                <label className="block text-gray-900 dark:text-gray-300 mb-2" htmlFor="name">Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange} 
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-900 dark:text-gray-300 mb-2" htmlFor="email">Email</label>    
                <input
                    type="email"
                    id="email"  
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-900 dark:text-gray-300 mb-2" htmlFor="company">Company</label>
                <input
                    type="text" 
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border dark:text-white border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
            </div>
            <div className="mb-4">
                <label className="block text-gray-900 dark:text-gray-300 mb-2" htmlFor="quantity">Quantity</label>
                <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300  dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
            </div>
            <div className="mb-6">
                <label className="block text-gray-900 dark:text-gray-300 mb-2" htmlFor="message">Message</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300  dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" 
                ></textarea>
            </div>
            <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 font-medium"
            >
                Submit Request  
            </button>
        </form>
    </div>
</section>
  );
}

export default QuoteRequest;

  

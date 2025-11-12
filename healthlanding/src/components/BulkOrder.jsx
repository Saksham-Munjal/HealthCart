import React from "react";
import { useState } from "react";   
import { toast } from "react-toastify";
import axios from "axios";

const BulkOrder = () => {
    const [formData , setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        quantity: "",
        message: "",
});
const[loading,setloading] = useState(false);

const handleChange = (e) => {
    setFormData({...formData, [e.target.name] : e.target.value });
};

const handleSubmit = async (e) =>
{
    e.preventDefault();
    if(!formData.name || !formData.email || !formData.quantity){
        toast.error("Please fill all required fields")
        return;
    }

    try{
        setloading(true);
        const res = await axios.post("http://localhost : 8080/api/quotes",
            {...formData, type: "bulk"},
            { withCredentials: true}
        );
        toast.success(res.data.msg || "Bulk Order Request Submitted")
        setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            quantity: "",
            message: "",
        });
    }
    catch(err){
        console.error("Error submitting bulk order:", err);
      toast.error("Failed to submit request. Try again.");
    }
    finally{
        setloading(false);
    }
};

 return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12">
        <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Request a Bulk Order Quote
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-10">
          Need large quantities for your business, gym, or organization? Fill out the form below and our team will contact you within 24 hours.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-2">
                Phone
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-2">
                Company / Organization
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-200 mb-2">
              Quantity Needed *
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-200 mb-2">
              Message / Requirements
            </label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Mention your specific needs or delivery timeline..."
              className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-70"
          >
            {loading ? "Submitting..." : "Submit Bulk Order Request"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default BulkOrder;


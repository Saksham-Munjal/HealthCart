import React, { useEffect } from "react";
import { useState } from "react";   
import { toast } from "react-toastify";
import axios from "axios";


const BulkOrder = () => {
    const [formData , setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
});
const [rows , setRows] = useState([
   { productId: "", name: "", quantity: "" }
]);
const [allProducts, setAllProducts] = useState([]);
const[loading,setloading] = useState(false);

useEffect(() => {
  axios.get("http://localhost:8080/api/products")
  .then(res => setAllProducts(res.data))
  .catch(err => {
    console.error("Failed to fetch products:", err);
        toast.error("Unable to load products");
  });
}, []);

const handleMainChange = (e) => {
    setFormData(prev => ({...prev, [e.target.name] : e.target.value }));
};

const handleRowChange = (index,field,value) => {
  const copy = [...rows];
  copy[index][field] = value;

  if (field === "productId") {
      const prod = allProducts.find(p => p._id === value);
      copy[index].name = prod ? prod.name : "";
    }
    setRows(copy);
};

const addRow = () => setRows(prev => [...prev, { productId: "", name: "", quantity: "" }]);
const removeRow = (i) => setRows(prev => prev.filter((_, idx) => idx !== i));

const validate = () => {
    if (!formData.name || !formData.email) {
      toast.error("Name and email are required");
      return false;
    }
    for (const r of rows) {
      if (!r.productId || !r.quantity) {
        toast.error("Select a product and enter quantity for each row");
        return false;
      }
    }
    return true;
  };



const handleSubmit = async (e) =>
{
    e.preventDefault();
    if (!validate()) return;

setloading(true);
    try{
      const productsPayload = rows.map(r => ({
        productId: r.productId,
        name: r.name,
        quantity: parseInt(r.quantity, 10)
      }));

      const payload = {
        ...formData,
        products: productsPayload,
        type: "bulk"
      };

        const res = await axios.post("http://localhost:8080/api/quotes",
            payload,
            { withCredentials: true}
        );
        toast.success(res.data.msg || "Bulk Order Request Submitted")
        setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            message: "",
        });
        setRows([{ productId: "", 
          name: "",
           quantity: ""
           }]);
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
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
          Request a Bulk Order Quote
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleMainChange}
                placeholder="Full name *"
                className="p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleMainChange}
                placeholder="Email *"
                className=" p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleMainChange}
                placeholder="Phone"
                className=" p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleMainChange}
                placeholder="Company / Organization"
                className="p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
          </div>

            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleMainChange}
              placeholder="Mention your specific needs or delivery timeline..."
              className="w-full p-3 border rounded-md bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          
          <div>
            <h3 className="font-semibold mb-2 dark:text-white">Products</h3>

            {rows.map((row ,idx ) => (
              <div key={idx} className="flex items-center gap-3 mb-3">
                <select
                  value={row.productId}
                  onChange={(e) => handleRowChange(idx, "productId", e.target.value)}
                  className="flex-1 p-2 rounded border dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select product</option>
                  {allProducts.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>

                <input
                  type="number"
                  min="1"
                  value={row.quantity}
                  onChange={(e) => handleRowChange(idx, "quantity", e.target.value)}
                  placeholder="Qty"
                  className="w-28 p-2 rounded border dark:bg-gray-700 dark:text-white"
                />
                
                {idx > 0 && (
                  <button type="button" onClick={() => removeRow(idx)} className="px-3 py-1 rounded bg-red-500 text-white">Remove</button>
                )}
              </div>
            ))}
            <button type="button" onClick={addRow} className="px-4 py-2 rounded bg-blue-600 text-white">+ Add product</button>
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


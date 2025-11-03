import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products", {
        withCredentials: true,
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/products", formData, {
        withCredentials: true,
      });
      setProducts([...products, res.data.product]);
      setFormData({ name: "", description: "", price: "", image: "" });
      toast.success("✅ Product added successfully!");
    } catch (err) {
      console.error("Error adding product:", err.response?.data || err);
      toast.error("❌ Failed to add product.");
    }
  };

  // Delete product
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/products/${productId}`, {
        withCredentials: true,
      });
      setProducts(products.filter((product) => product._id !== productId));
      toast.success("🗑️ Product deleted successfully!");
    } catch (err) {
      console.error("Error deleting product:", err.response?.data || err);
      toast.error("❌ Failed to delete product.");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-900 dark:text-white">Loading products...</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Manage Products
        </h2>

        <form
          className="mb-12 bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md"
          onSubmit={handleAddProduct}
        >
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Add New Product
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border dark:text-white border-gray-300 rounded-md"
            />

            <textarea
              name="description"
              placeholder="Product Description"
              value={formData.description}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border dark:text-white border-gray-300 rounded-md"
            />

            <input
              type="number"
              name="price"
              placeholder="Product Price"
              value={formData.price}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border dark:text-white border-gray-300 rounded-md"
            />

            <input
              type="text"
              name="image" // ✅ Correct name
              placeholder="Image URL"
              value={formData.image} // ✅ Correct value
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border dark:text-white border-gray-300 rounded-md"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Add Product
            </button>
          </div>
        </form>

        {products.length === 0 ? (
          <p className="text-gray-900 dark:text-white">No products available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover mb-4 rounded-md"
                />
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="text-gray-600 dark:text-white mb-4">
                  {product.description}
                </p>
                <p className="text-lg font-bold text-green-600 mb-4">
                  ${product.price}
                </p>
                <button
                  onClick={() => handleDeleteProduct(product._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete Product
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminProducts;

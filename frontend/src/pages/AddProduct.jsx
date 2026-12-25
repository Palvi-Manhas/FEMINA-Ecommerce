
import React, { useState } from "react";
import API from "../api/api";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    oldPrice: "",
    image: "",
    sizes: ["S", "M", "L", "XL"],
    stock: 0,
    isActive: true
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/products",
        {
          ...formData,
          price: Number(formData.price),
          oldPrice: Number(formData.oldPrice),
          stock: Number(formData.stock)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Product added successfully!");

      setFormData({
        name: "",
        description: "",
        category: "",
        price: "",
        oldPrice: "",
        image: "",
        sizes: ["S", "M", "L", "XL"],
        stock: 0,
        isActive: true
      });

    } catch (error) {
      alert(error.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          Add New Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            name="category"
            placeholder="Category (Dresses, Tops, Jeans)"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            name="oldPrice"
            type="number"
            placeholder="Old Price"
            value={formData.oldPrice}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            name="image"
            placeholder="Product Image URL"
            value={formData.image}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <input
            name="stock"
            type="number"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <button
            type="submit"
            className="w-full bg-pink-600 text-white p-3 rounded font-semibold hover:bg-pink-700"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;

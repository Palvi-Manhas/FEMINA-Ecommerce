
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import API from "../api/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/auth/admin-login", {
  email: formData.email,
  password: formData.password,
});

localStorage.setItem("token", response.data.token);
localStorage.setItem("user", JSON.stringify(response.data.user));
localStorage.setItem("role", "admin");

alert("Admin login successful!");

navigate("/");

    } catch (error) {
      console.error("Admin login error:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Admin login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1EDF5] flex items-center justify-center px-5 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 md:p-10">

        <div className="flex justify-center mb-5">
          <div className="bg-purple-100 p-4 rounded-full">
            <FiLock className="text-purple-600 text-3xl" />
          </div>
        </div>

        <h1 className="text-3xl font-serif font-bold text-center">
          FEMINA<span className="text-purple-500">.</span>
        </h1>

        <h2 className="text-2xl font-semibold text-center mt-5">
          Admin Login
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Welcome back, Administrator.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Admin Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:border-purple-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-500"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login as Admin"}
          </button>

        </form>

        <div className="border-t mt-7 pt-5 text-center">
          <Link
            to="/login"
            className="text-sm text-gray-500 hover:text-purple-600"
          >
            ← Back to User Login
          </Link>
        </div>

        <Link
          to="/"
          className="block text-center text-sm text-gray-400 mt-5 hover:text-purple-500"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
};

export default AdminLogin;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import API from "../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      alert("Registration successful! Please login.");

        localStorage.removeItem("token");
        localStorage.removeItem("user");
         localStorage.removeItem("role");

       navigate("/login");

    } catch (error) {
      alert(
        error.response?.data?.message || "Registration failed!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBECEF] flex items-center justify-center px-5 py-10">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 md:p-10">

        <h1 className="text-3xl font-serif font-bold text-center">
          FEMINA<span className="text-pink-500">.</span>
        </h1>

        <h2 className="text-2xl font-semibold text-center mt-6">
          Create Account
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Join FEMINA and discover your style.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-500"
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
                placeholder="Create password"
                minLength={6}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:border-pink-500"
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

          <div>
            <label className="block text-sm font-medium mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              minLength={6}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E85D8E] text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition mt-3 disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?

          <Link
            to="/login"
            className="text-pink-500 font-semibold ml-1 hover:underline"
          >
            Login
          </Link>
        </p>

        <button
          onClick={() => navigate("/")}
          className="block mx-auto text-sm text-gray-400 mt-5 hover:text-pink-500"
        >
          ← Back to Home
        </button>

      </div>
    </div>
  );
};

export default Register;

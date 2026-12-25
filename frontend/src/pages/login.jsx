
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import API from "../api/api";

const Login = () => {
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

    console.log("NEW LOGIN FUNCTION RUNNING");
  try {
    setLoading(true);

    const response = await API.post("/auth/login", {
      email: formData.email.trim(),
      password: formData.password,
    });

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    localStorage.setItem("role", "user");

    alert("Login successful!");
    navigate("/");

  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);

    alert(error.response?.data?.message || "Login failed!");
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

        <h2 className="text-2xl font-semibold text-center mt-8">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Login to continue shopping with us.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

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
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-300"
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
                placeholder="Enter your password"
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

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-pink-500" />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => alert("Connect password recovery later.")}
              className="text-pink-500 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E85D8E] text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-600 mt-7">
          Don't have an account?

          <Link
            to="/register"
            className="text-pink-500 font-semibold ml-1 hover:underline"
          >
            Register
          </Link>
        </p>

        <div className="border-t mt-7 pt-5 text-center">
          <Link
            to="/admin-login"
            className="text-sm text-gray-500 hover:text-pink-500"
          >
            Admin Login →
          </Link>
        </div>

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

export default Login;

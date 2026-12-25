
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiSearch,
  FiLogOut,
} from "react-icons/fi";

const Navbar = () => {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    setIsLoggedIn(false);
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow fixed w-full h-12 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-2">

        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-3xl font-bold cursor-pointer"
        >
          FEMINA.
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="text-pink-500">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-4 text-xl">

          <Link to="/search">
            <FiSearch className="cursor-pointer hover:text-pink-500" />
          </Link>

          {/* Cart Icon */}
          <Link to="/cart">
            <FiShoppingBag className="cursor-pointer hover:text-pink-500" />
          </Link>

          {/* Login / Logout */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium text-pink-500 hover:text-pink-700"
            >
              <FiLogOut />
              Logout
            </button>
          ) : (
            <Link to="/login">
              <FiUser className="text-gray-700 hover:text-pink-500 cursor-pointer" />
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;

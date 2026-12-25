import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./components/Products";
import ProductDetails from './pages/ProductDetails';

import Hero from './pages/Hero'
import { Categories } from './pages/Categories'
import Shop from './pages/Shop';
import About from './pages/About';
import Search from './pages/Search';
import Login from './pages/login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>

           {/* Public Pages */}
        <Route path="/" element={<Hero />} />
        <Route  path="/search" element={<Search/>}/>
        <Route path="/about" element={<About />} />

      
         {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />


       {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/categories" element={<Categories />} />
          <Route path="/shop" element={<Shop />} />
         <Route path="/products" element={<Products />} />
         <Route path="/products/:id" element={<ProductDetails />} />

         <Route  path="/admin/add-product" element={<AddProduct />}/>
         <Route path="/cart" element={<Cart />} />
         <Route path="/checkout" element={<Checkout />} />

        </Route>
  
      </Routes>
    </BrowserRouter>

     
  )
}

export default App
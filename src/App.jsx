import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import AboutUsPage from './Pages/AboutUsPage'
import ReservationPage from './Pages/ReservationPage'
import ContactPage from './Pages/ContactPage'
import OurCheafPage from './Pages/OurCheafPage'
import ShopPage from './Pages/ShopPage'
import CartDetails from './Pages/CartDetails'
import ProductDetails from './Pages/ProductDetails'
import CheckoutPage from './Pages/CheckoutPage'
import OrderDetails from './Pages/OrderDetails'
import RegularFood from './Pages/RegularFood'
import MainDish from './Pages/MainDish'




const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<AboutUsPage/>} />
        <Route path="/reservation" element={<ReservationPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
        <Route path="/cheaf" element={<OurCheafPage/>} />
        <Route path="/shop" element={<ShopPage/>} />
        <Route path="/cart" element={<CartDetails/>} />
        <Route path="/product/:id" element={<ProductDetails/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
        <Route path="/order-details" element={<OrderDetails/>} />
        <Route path="/regular-food" element={<RegularFood/>} />
        <Route path="/main-dish" element={<MainDish/>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { IoCloseOutline } from 'react-icons/io5';
import { FaTruck } from 'react-icons/fa';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';
import { calculateSubtotal, calculateTotal, formatPrice } from '../utils/price';

const CartDetails = () => {
  const [cart, setCart] = useState([]);
  const loadCart = () => {
    try {
      const raw = localStorage.getItem('cart') || '[]';
      let parsed;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
      const items = Array.isArray(parsed) ? parsed : [];
      setCart(items.map(i => ({ ...i, price: Number(i.price) || i.price || 0 })));
    } catch (err) {
      setCart([]);
    }
  };

  useEffect(() => {
    loadCart();
    const onUpdate = () => loadCart();
    window.addEventListener('cart_updated', onUpdate);
    window.addEventListener('storage', onUpdate);
    return () => {
      window.removeEventListener('cart_updated', onUpdate);
      window.removeEventListener('storage', onUpdate);
    };
  }, []);

  const navigate = useNavigate();

  const subtotal = calculateSubtotal(cart);
  const total = calculateTotal(cart, { shipping: 0, taxRate: 0 });

  return (
    <>
    <Navbar/>
    
      <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[350px] md:h-[450px] flex flex-col items-center justify-center text-white text-center px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/75"></div>
        </div>

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-1 mb-4"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
            ))}
          </motion.div>
          <p className="text-lg md:text-xl font-serif mb-2">My Cart</p>
          <h1 className="text-6xl md:text-8xl font-serif">Cart Details</h1>
        </div>
      </section>

      {/* --- CART CONTENT SECTION --- */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
          {/* Left Column: Product Table */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 border border-gray-100 p-4 md:p-8"
          >
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-6 pb-6 border-b border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-gray-900">
              <div className="col-span-1"></div>
              <div className="col-span-1"></div>
              <div className="col-span-1 text-center">Product</div>
              <div className="col-span-1 text-center">Price</div>
              <div className="col-span-1 text-center">Quantity</div>
              <div className="col-span-1 text-right">Subtotal</div>
            </div>

            {/* Product Items */}
            {cart.length === 0 ? (
              <div className="py-12 text-center text-gray-500">Your cart is empty.</div>
            ) : (
              cart.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-2 md:grid-cols-6 items-center py-8 border-b border-gray-100 gap-4">
                  <div className="col-span-1 flex justify-center order-1">
                    <button className="text-gray-300 hover:text-red-500 transition-colors" onClick={() => {
                      const newCart = cart.filter(c => c.id !== item.id);
                      setCart(newCart);
                      localStorage.setItem('cart', JSON.stringify(newCart));
                      try { window.dispatchEvent(new Event('cart_updated')); } catch(e) {}
                    }}>
                      <IoCloseOutline size={22} />
                    </button>
                  </div>
                  <div className="col-span-1 order-2">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover mx-auto shadow-sm"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1 text-center font-serif text-sm order-4 md:order-3">
                    {item.name}
                  </div>
                  <div className="col-span-1 text-center text-[11px] font-bold text-gray-800 order-5 md:order-4">
                    ${Number(item.price).toFixed(2)}
                  </div>
                  <div className="col-span-1 flex justify-center order-3 md:order-5">
                    <div className="flex border border-gray-100">
                      <button onClick={() => {
                        const newCart = cart.map(c => c.id === item.id ? { ...c, quantity: Math.max(1, (c.quantity || 1) - 1) } : c);
                        setCart(newCart);
                        localStorage.setItem('cart', JSON.stringify(newCart));
                        try { window.dispatchEvent(new Event('cart_updated')); } catch(e) {}
                      }} className="px-3 py-1 hover:bg-gray-50">-</button>
                      <span className="px-3 py-1 text-[11px] font-bold border-x border-gray-100 min-w-[40px] flex items-center justify-center">{item.quantity || 1}</span>
                      <button onClick={() => {
                        const newCart = cart.map(c => c.id === item.id ? { ...c, quantity: (c.quantity || 1) + 1 } : c);
                        setCart(newCart);
                        localStorage.setItem('cart', JSON.stringify(newCart));
                        try { window.dispatchEvent(new Event('cart_updated')); } catch(e) {}
                      }} className="px-3 py-1 hover:bg-gray-50">+</button>
                    </div>
                  </div>
                  <div className="col-span-1 text-right text-[11px] font-bold text-gray-800 order-6">
                    ${(Number(item.price) * (item.quantity || 1)).toFixed(2)}
                  </div>
                </div>
              ))
            )}

            {/* Actions Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
              <div className="flex w-full md:w-auto">
                <input 
                  type="text" 
                  placeholder="Coupon code" 
                  className="border border-gray-100 px-4 py-2.5 text-[10px] outline-none flex-grow md:w-48"
                />
                <button className="bg-[#E65C00] text-white px-6 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-[#cc5200] transition-colors">
                  Apply Coupon
                </button>
              </div>
              <button className="w-full md:w-auto bg-[#E65C00] text-white px-8 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-[#cc5200] transition-colors">
                Update Cart
              </button>
            </div>
          </motion.div>

          {/* Right Column: Cart Totals */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 border border-gray-100 p-8"
          >
            <h2 className="text-xl font-serif mb-8 border-b border-gray-100 pb-4">Cart Totals</h2>
            
            <div className="space-y-6">
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Subtotal</span>
                <span className="text-[11px] font-bold">${formatPrice(subtotal)}</span>
              </div>
              
              <div className="flex justify-between border-b border-gray-100 pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Shipping</span>
                <div className="text-right">
                  <p className="text-[11px] font-bold flex items-center justify-end gap-2 text-gray-800">
                    Free shipping <FaTruck size={12} className="text-[#E65C00]" />
                  </p>
                  <p className="text-[9px] text-gray-400 mt-1">Shipping to **AL**</p>
                  <button className="text-[9px] font-black uppercase tracking-widest text-[#E65C00] mt-1 underline">Change address</button>
                </div>
              </div>

              <div className="flex justify-between pb-8">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Total</span>
                <span className="text-[11px] font-bold text-gray-900">${formatPrice(total)}</span>
              </div>

              <Link to="/checkout" className="w-full md:w-auto bg-[#E65C00] text-white px-6 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-[#cc5200] transition-colors flex items-center justify-center no-underline">
                Proceed to Checkout
              </Link>

          </div>
          </motion.div>
        </div>
      </section>
      
    </div>
    
    
    <Footer/>
    
    
    </>
  );
};

export default CartDetails;
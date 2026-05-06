import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSearch, HiOutlineHeart, HiOutlineShoppingBag } from 'react-icons/hi';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const ShopPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const products = [
    { id: 1, name: "Bacon's Burger", price: "$25.00", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500" },
    { id: 2, name: "Chicken Roast", price: "$35.00", img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=500" },
    { id: 3, name: "Crispy Stir Chicken", price: "$45.00", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=500" },
    { id: 4, name: "Fresh Cashew Salad", price: "$15.00", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500" },
    { id: 5, name: "Sticky Rice Sushi", price: "$55.00", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=500" },
    { id: 6, name: "Prawn Red Noodle", price: "$32.00", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=500" },
  ];

  const navigate = useNavigate();

  const parsePrice = (p) => (typeof p === 'number' ? p : parseFloat(String(p).replace(/[^0-9.-]+/g, '')) || 0);

  const handleAddToCart = (item) => {
    try {
      const raw = localStorage.getItem('cart') || '[]';
      let parsed;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
      const cart = Array.isArray(parsed) ? parsed : [];
      const price = parsePrice(item.price);
      const existing = cart.find((c) => c.id === item.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        cart.push({ id: item.id, name: item.name, price, img: item.img, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      // notify listeners in this window/tab
      try { window.dispatchEvent(new Event('cart_updated')); } catch(e) {}
      navigate('/cart');
    } catch (err) {
      console.error('Add to cart failed', err);
    }
  };

  return (
  <>
  <Navbar/>
  
      <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[300px] md:h-[400px] flex flex-col items-center justify-center text-white text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/75"></div>
        </div>

        <div className="relative z-10">
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
            ))}
          </div>
          <p className="text-lg font-serif mb-2">Shop</p>
          <h1 className="text-5xl md:text-7xl font-serif">Our Menus</h1>
        </div>
      </section>

      {/* --- SHOP CONTENT --- */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Showing 1–6 of 12 Results</p>
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-100 py-2 pl-4 pr-10 text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer hover:border-gray-300 transition-colors">
              <option>Default Sorting</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-current"></div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode='wait'>
            {products.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col items-center"
              >
                <Link to={`/product/${item.id}`} state={{ product: item }} className="relative w-full aspect-square overflow-hidden mb-6 bg-gray-50 shadow-sm block">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  
                  {/* Action Icons Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <motion.button 
                      whileHover={{ backgroundColor: '#E65C00', color: '#fff', scale: 1.05 }}
                      className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg transition-colors"
                    >
                      <HiOutlineSearch size={20} />
                    </motion.button>

                    <motion.button 
                      onClick={() => handleAddToCart(item)}
                      whileHover={{ backgroundColor: '#E65C00', color: '#fff', scale: 1.05 }}
                      className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg transition-colors"
                    >
                      <HiOutlineShoppingBag size={20} />
                    </motion.button>

                    <motion.button 
                      whileHover={{ backgroundColor: '#E65C00', color: '#fff', scale: 1.05 }}
                      className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg transition-colors"
                    >
                      <HiOutlineHeart size={20} />
                    </motion.button>
                  </div>
                </Link>

                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-1 group-hover:text-[#E65C00] transition-colors cursor-pointer">
                  {item.name}
                </h3>
                <p className="text-[11px] font-bold text-[#E65C00] tracking-widest">{item.price}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-20 gap-2">
          <button className="w-10 h-10 border border-gray-100 flex items-center justify-center text-gray-400 hover:border-[#E65C00] hover:text-[#E65C00] transition-all">
            <FaChevronLeft size={10} />
          </button>
          
          {[1, 2, 3].map((num) => (
            <button 
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`w-10 h-10 border text-[10px] font-black transition-all ${
                currentPage === num 
                ? 'bg-[#E65C00] border-[#E65C00] text-white' 
                : 'border-gray-100 text-gray-400 hover:border-[#E65C00] hover:text-[#E65C00]'
              }`}
            >
              {num < 10 ? `0${num}` : num}
            </button>
          ))}

          <button className="w-10 h-10 border border-gray-100 flex items-center justify-center text-gray-400 hover:border-[#E65C00] hover:text-[#E65C00] transition-all">
            <FaChevronRight size={10} />
          </button>
        </div>

      </section>
      
    </div>
  

  
  <Footer/>
  
  
  
  </>
  );
};

export default ShopPage;
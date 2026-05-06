import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaStar, FaRegStar } from 'react-icons/fa';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import BookTable from './BookTable';
import Feedback from './Feedback';
const menuData = [
  { id: 1, name: "Chicha Morada", category: "BREAKFAST", price: "$44.00", rating: 5, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80" },
  { id: 2, name: "Tommy's Margarita", category: "DINNER", price: "$12.00", rating: 4, img: "https://images.immediate.co.uk/production/volatile/sites/30/2022/06/SpicyMargaritas-9fcdbe2.jpg" },
  { id: 3, name: "Prickly Pear Tonic", category: "LUNCH", price: "$14.00", rating: 3, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80" },
  { id: 4, name: "Crispy Skin Chicken", category: "DINNER", price: "$32.00", rating: 5, img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=500&q=80" },
  { id: 5, name: "Wild Mushroom Arancini", category: "BREAKFAST", price: "$18.00", rating: 4, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80" },
  { id: 6, name: "Fresh Oysters Dozen", category: "DINNER", price: "$65.00", rating: 5, img: "https://www.heinens.com/content/uploads/2024/11/Heinens-Oysters-Rockefeller_800x550.png" },
  { id: 7, name: "Bruno's Scribble", category: "LUNCH", price: "$22.00", rating: 4, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
  { id: 8, name: "Purple Corn Tostada", category: "LUNCH", price: "$16.00", rating: 5, img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80" },
];

const categories = ["ALL", "BREAKFAST", "DINNER", "LUNCH"];

const RegularFood = () => {
  const [filter, setFilter] = useState("ALL");

  const filteredItems = filter === "ALL" 
    ? menuData 
    : menuData.filter(item => item.category === filter);

  return (
    <>
    <Navbar/>
    
       <div className="min-h-screen bg-white font-serif">
      {/* Hero Section */}
      <div 
        className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1500&q=80')` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center text-white z-10 px-4">
          <p className="text-orange-500 text-sm tracking-[0.3em] mb-2 uppercase">Menu Tab</p>
          <h1 className="text-5xl md:text-7xl font-light italic">Special Menus</h1>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 text-xs tracking-widest transition-all duration-300 border ${
                filter === cat 
                ? "bg-orange-600 border-orange-600 text-white" 
                : "bg-white border-gray-200 text-gray-500 hover:border-orange-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} state={{ product: item }}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                >
                  <div className="overflow-hidden mb-4 relative aspect-square">
                    <motion.img 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      src={item.img} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="text-center">
                    <div className="flex justify-center gap-1 mb-2 text-orange-400 text-[10px]">
                      {[...Array(5)].map((_, i) => (
                        i < item.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                      ))}
                    </div>
                    <h3 className="text-gray-800 text-sm font-medium tracking-wide mb-1 group-hover:text-orange-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-orange-600 text-xs font-bold">{item.price}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        <div className="flex justify-center mt-16">
          <button className="border-2 border-gray-200 px-8 py-3 text-[10px] tracking-[0.2em] font-bold text-gray-800 hover:bg-black hover:text-white hover:border-black transition-all duration-300 uppercase">
            More Foods
          </button>
        </div>
      </div>
    </div>
    
    <BookTable/>
    
    <Feedback/>
    <Footer/>
    
    
    </>
  );
};

export default RegularFood;
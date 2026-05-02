import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowUp, MdArrowForwardIos } from 'react-icons/md';

const menuData = [
  {
    id: 1,
    name: 'CHICHA MORADA',
    price: '$33.00',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 2,
    name: "TOMMY'S MARGARITA",
    price: '$30.00',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'PRICKLY PEAR TONIC',
    price: '$15.00',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'CRISPY SKIN CHICKEN',
    price: '$15.00',
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=500&auto=format&fit=crop',
  },
];

const FoodMenu = () => {
  return (
    <div className="relative min-h-screen bg-white py-20 px-6 font-sans">
      
      {/* --- HEADER SECTION --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="flex justify-center gap-1 mb-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-2 h-2 rotate-45 bg-orange-500"></div>
          ))}
        </div>
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4 tracking-wider">
          OUR SET MENUS
        </h2>
        <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          A restaurant is a business that prepares and serves food and drinks to customers. 
          Meals are generally served.
        </p>
      </motion.div>

      {/* --- MENU GRID --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {menuData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer text-center"
          >
            <a href={`/product/${item.id}`} className="overflow-hidden mb-6 aspect-[4/5] block">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </a>
            <h3 className="text-sm font-bold text-gray-800 tracking-widest mb-2 group-hover:text-orange-600 transition-colors">
              {item.name}
            </h3>
            <p className="text-orange-500 font-bold text-sm">{item.price}</p>
          </motion.div>
        ))}
      </div>

      {/* --- FOOTER ACTION --- */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="flex justify-center"
      >
        <button className="flex items-center gap-3 border border-gray-200 px-8 py-3 text-[10px] font-black tracking-[0.2em] text-gray-800 uppercase hover:bg-gray-900 hover:text-white transition-all duration-300">
          More Dishes <MdArrowForwardIos size={10} />
        </button>
      </motion.div>

      {/* --- FLOATING SCROLL BUTTON --- */}
      <motion.div 
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ y: -5 }}
      >
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-orange-600 text-white p-3 rounded-full shadow-xl hover:bg-orange-700 transition-colors"
        >
          <MdKeyboardDoubleArrowUp size={24} />
        </button>
      </motion.div>

    </div>
  );
};

export default FoodMenu;
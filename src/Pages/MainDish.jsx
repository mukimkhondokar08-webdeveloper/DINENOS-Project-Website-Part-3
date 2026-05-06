import React from 'react';
import { motion } from 'framer-motion';
import { PiBowlFoodLight } from 'react-icons/pi';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import BookTable from './BookTable';
import Feedback from './Feedback';
import { Link } from 'react-router-dom';
const menuItems = [
  { id: 1, name: "Chicha Morada", price: "$10.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80" },
  { id: 2, name: "Tommy's Margarita", price: "$12.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&w=150&q=80" },
  { id: 3, name: "Prickly Pear Tonic", price: "$15.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=150&q=80" },
  { id: 4, name: "Crispy Skin Chicken", price: "$18.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=150&q=80" },
  { id: 5, name: "Wild Mushroom Arancini", price: "$10.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=150&q=80" },
  { id: 6, name: "Fresh Oysters Dozen", price: "$56.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1553244729-190127ec90de?auto=format&fit=crop&w=150&q=80" },
  { id: 7, name: "Bruno's Scribble", price: "$10.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80" },
  { id: 8, name: "Purple Corn Tostada", price: "$16.00", desc: "Beetroot And Carrots, Goat Cheese, Ricotta", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&q=80" },
];

const MainFoodPage = () => {
  return (
    <>
    <Navbar/>
    
      <div className="min-h-screen bg-white select-none">
      
      {/* Hero Section */}
      <section 
        className="relative h-[55vh] md:h-[65vh] flex items-center justify-center bg-fixed bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80')` }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative text-center z-10 px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="flex gap-1.5 mb-6">
              {[...Array(3)].map((_, i) => (
                <span key={i} className="w-2.5 h-2.5 rounded-full bg-orange-600 shadow-lg shadow-orange-600/30"></span>
              ))}
            </div>
            <p className="text-white text-lg md:text-xl font-serif tracking-[0.1em] mb-3">Menu List</p>
            <h1 className="text-5xl md:text-8xl text-white font-serif italic tracking-tight drop-shadow-md">
              Special Menus
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Menu Body */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="flex justify-center items-center gap-6 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-orange-200"></div>
            <div className="relative">
              <span className="absolute -inset-2 bg-orange-50 rounded-full blur-sm"></span>
              <PiBowlFoodLight className="text-2xl text-orange-600 relative" />
            </div>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-orange-200"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-800 mb-4 font-light">Starters & Main Dishes</h2>
          <p className="max-w-xl mx-auto text-gray-400 text-xs md:text-sm italic leading-relaxed tracking-wide">
            It's the story of an everlasting love affair, dinner delicious and the Atlanta classic in the city.
          </p>
        </div>

        {/* Adaptive Grid for All Devices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
          {menuItems.map((item, index) => (
            <Link key={item.id} to={`/product/${item.id}`} state={{ product: item }}>
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="flex items-start group cursor-pointer"
            >
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-dashed border-gray-100 p-1.5 group-hover:border-orange-500 transition-all duration-500">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover rounded-full group-hover:rotate-6 transition-transform duration-700"
                  />
                </div>
              </div>
              
              <div className="ml-5 flex-grow border-b border-dashed border-gray-200 pb-3 h-full flex flex-col justify-center">
                <div className="flex justify-between items-baseline mb-1.5">
                  <h4 className="text-sm md:text-lg font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                    {item.name}
                  </h4>
                  <span className="text-sm md:text-base font-bold text-gray-900 bg-gray-50 px-2 py-0.5 rounded group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                    {item.price}
                  </span>
                </div>
                <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest font-medium">
                  {item.desc}
                </p>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-20">
          <motion.button 
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="bg-orange-600 text-white px-10 py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black transition-colors duration-400 w-full sm:w-auto shadow-lg shadow-orange-600/20"
          >
            View More
          </motion.button>
          <motion.button 
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="border-2 border-gray-100 text-gray-800 px-10 py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white hover:border-black transition-all duration-400 w-full sm:w-auto"
          >
            Food Menu
          </motion.button>
        </div>
      </section>

    </div>
    
    
    <BookTable/>
    
    <Feedback/>
    <Footer/>
    
    
    
    
    </>
  );
};

export default MainFoodPage;
import React, { useState } from 'react';
import { 
  FiSearch, FiUser, FiChevronDown, FiMenu, 
  FiX, FiShoppingBag, FiTruck 
} from 'react-icons/fi';
import { SlBasket } from 'react-icons/sl';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    { 
        name: 'HOME', 
        hasDropdown: true, 
        subItems: ['Home Style 1', 'Home Style 2', 'Home Style 3'] 
    },
    { 
        name: 'ABOUT', 
        hasDropdown: true, 
        subItems: ['Our Story', 'Our Chefs', 'Testimonials'] 
    },
    { 
        name: 'MENU', 
        hasDropdown: true, 
        subItems: ['Breakfast', 'Lunch Menu', 'Dinner Menu', 'Drinks'] 
    },
    { 
        name: 'PAGES', 
        hasDropdown: true, 
        subItems: ['Gallery', 'FAQ', 'Booking Table', '404 Page'] 
    },
    { name: 'CONTACT', hasDropdown: false },
    { name: 'BRANCH', hasDropdown: false },
  ];

  return (
    <header className="w-full font-sans sticky top-0 z-50 shadow-sm">
      {/* TOP BAR - DARK NAVY */}
      <div className="bg-[#0c0d21] text-white py-2.5 px-4 md:px-12 flex justify-between items-center text-[11px] font-bold tracking-widest">
        <div className="flex items-center gap-2">
          <FiTruck className="text-sm text-white" />
          <span className="uppercase">Free Express Shipping Over $200!</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-1 cursor-pointer hover:text-orange-400 transition">
            ENGLISH <FiChevronDown className="text-xs" />
          </div>
          <div className="w-[1px] h-3 bg-gray-700"></div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-orange-400 transition uppercase">
            <FiUser className="text-sm" />
            My Account
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="bg-white py-4 px-4 md:px-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* LOGO */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="flex flex-col items-center">
               <div className="relative">
                 <div className="w-10 h-6 bg-[#f3a633] rounded-t-full border-2 border-[#0c0d21]"></div>
                 <div className="w-12 h-1 bg-[#0c0d21] rounded-full mt-0.5"></div>
                 <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-1">
                    <div className="w-0.5 h-2 bg-[#0c0d21] rotate-[-30deg]"></div>
                    <div className="w-0.5 h-2 bg-[#0c0d21]"></div>
                    <div className="w-0.5 h-2 bg-[#0c0d21] rotate-[30deg]"></div>
                 </div>
               </div>
               <span className="text-xl font-black tracking-tighter text-[#0c0d21] mt-[-2px]">RESTINA</span>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <li 
                key={index} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href="#" className="flex items-center gap-1 text-[13px] font-bold text-[#0c0d21] hover:text-[#f3a633] transition-colors uppercase">
                  {item.name}
                  {item.hasDropdown && <FiChevronDown className={`transition-transform duration-300 ${activeDropdown === index ? 'rotate-180' : ''}`} />}
                </a>

                {/* DROPDOWN ANIMATION */}
                <AnimatePresence>
                  {item.hasDropdown && activeDropdown === index && (
                    <motion.ul
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute left-0 top-full mt-4 w-48 bg-white shadow-xl border-t-2 border-[#f3a633] py-4 rounded-b-md"
                    >
                      {item.subItems.map((sub, i) => (
                        <li key={i}>
                          <a href="#" className="block px-6 py-2 text-xs font-bold text-gray-700 hover:text-[#f3a633] hover:bg-gray-50 transition">
                            {sub}
                          </a>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          {/* ACTION AREA */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Search */}
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0c0d21] hover:text-white transition-all duration-300">
              <FiSearch className="text-lg" />
            </button>

            {/* Cart */}
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0c0d21] hover:text-white transition-all duration-300 relative">
              <SlBasket className="text-xl" />
              <span className="absolute -top-1 -right-1 bg-[#f3a633] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </button>

            {/* Order Now Button */}
            <button className="hidden md:flex items-center gap-2 bg-[#f3a633] hover:bg-[#0c0d21] hover:text-white text-black font-bold text-xs px-6 py-3.5 rounded-md transition-all uppercase">
              <FiShoppingBag className="text-lg" />
              Order Now
            </button>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden text-2xl text-[#0c0d21] ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU SIDEBAR */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[300px] bg-white z-[60] shadow-2xl lg:hidden flex flex-col"
            >
              <div className="p-6 border-b flex justify-between items-center">
                 <span className="font-black text-xl text-[#0c0d21]">RESTINA</span>
                 <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-full">
                   <FiX className="text-xl" />
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4">
                {menuItems.map((item, idx) => (
                  <div key={idx} className="border-b border-gray-50">
                    <div 
                      className="flex justify-between items-center px-6 py-4 font-bold text-[#0c0d21]"
                      onClick={() => setActiveDropdown(activeDropdown === idx ? null : idx)}
                    >
                      {item.name}
                      {item.hasDropdown && <FiChevronDown className={activeDropdown === idx ? 'rotate-180' : ''}/>}
                    </div>
                    {item.hasDropdown && activeDropdown === idx && (
                      <motion.div 
                        initial={{ height: 0 }} 
                        animate={{ height: 'auto' }} 
                        className="bg-gray-50 overflow-hidden"
                      >
                        {item.subItems.map((sub, i) => (
                          <a key={i} href="#" className="block px-10 py-3 text-sm font-semibold text-gray-600 border-b border-gray-100 last:border-0">
                            {sub}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-6">
                <button className="w-full flex items-center justify-center gap-2 bg-[#f3a633] text-black font-bold py-4 rounded-md">
                  <FiShoppingBag className="text-xl" />
                  ORDER NOW
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
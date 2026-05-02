import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaUserFriends, FaChild } from 'react-icons/fa';

// Mock data for the slider
const sliderData = [
  {
    id: 1,
    title1: "DELICIOUS",
    title2: "FOODS",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title1: "FRESH",
    title2: "INGREDIENTS",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
  },
  {
    id: 3,
    title1: "EXQUISITE",
    title2: "TASTE",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
  }
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play slider logic
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1));
    }, 4000); // Changes slide every 4 seconds

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col font-sans relative overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <div 
        className="flex-grow flex flex-col lg:flex-row relative z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        
        {/* Left Content Area */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-20 relative">
          
          {/* Subtle Background Decoration (Mimicking the leaf design) */}
          <svg className="absolute left-10 top-20 opacity-10 w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
             <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" />
             <path d="M12 6C8.69 6 6 8.69 6 12" />
          </svg>

          <div className="max-w-lg z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl lg:text-7xl font-serif text-gray-900 tracking-tight leading-tight mb-2">
                  {sliderData[currentSlide].title1}
                </h1>
                <h1 className="text-5xl lg:text-7xl font-serif text-gray-900 tracking-tight leading-tight mb-10">
                  {sliderData[currentSlide].title2}
                </h1>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#E65C00] text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-[#cc5200] transition-colors"
              >
                VIEW MORE
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent text-gray-800 border border-gray-300 px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-100 transition-colors"
              >
                FOOD MENU
              </motion.button>
            </div>
          </div>
        </div>

        {/* Right Image Area (Slider) */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide}
              src={sliderData[currentSlide].image}
              alt="Delicious Food"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            />
          </AnimatePresence>
          
          {/* Slider Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {sliderData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  currentSlide === index ? 'bg-[#E65C00]' : 'bg-white/50 hover:bg-white'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* --- BOOKING SECTION --- */}
      <div className="w-full bg-[#f9f9f9] py-10 px-4 z-20 flex justify-center">
        <div className="max-w-6xl w-full flex flex-col xl:flex-row items-center justify-between gap-6">
          
          <div className="flex-shrink-0">
            <h2 className="text-xl font-serif text-gray-800 tracking-widest">BOOK A TABLE</h2>
          </div>

          <form className="flex-grow w-full flex flex-col md:flex-row flex-wrap xl:flex-nowrap gap-4 justify-center">
            
            {/* Person Select */}
            <div className="relative w-full md:w-[calc(50%-0.5rem)] xl:w-auto flex-grow bg-white border border-gray-100 shadow-sm flex items-center px-4 py-3">
              <FaUserFriends className="text-gray-400 mr-3" />
              <select className="w-full bg-transparent outline-none text-gray-600 text-sm cursor-pointer appearance-none">
                <option value="">Person</option>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4+ People</option>
              </select>
            </div>

            {/* Kids Select */}
            <div className="relative w-full md:w-[calc(50%-0.5rem)] xl:w-auto flex-grow bg-white border border-gray-100 shadow-sm flex items-center px-4 py-3">
              <FaChild className="text-gray-400 mr-3" />
              <select className="w-full bg-transparent outline-none text-gray-600 text-sm cursor-pointer appearance-none">
                <option value="">Kids</option>
                <option value="0">0 Kids</option>
                <option value="1">1 Kid</option>
                <option value="2">2 Kids</option>
                <option value="3">3+ Kids</option>
              </select>
            </div>

            {/* Date Input */}
            <div className="relative w-full md:w-[calc(50%-0.5rem)] xl:w-auto flex-grow bg-white border border-gray-100 shadow-sm flex items-center px-4 py-3">
              <FaCalendarAlt className="text-gray-400 mr-3" />
              <input 
                type="date" 
                className="w-full bg-transparent outline-none text-gray-600 text-sm cursor-pointer"
                placeholder="Select Date"
              />
            </div>

            {/* Time Input */}
            <div className="relative w-full md:w-[calc(50%-0.5rem)] xl:w-auto flex-grow bg-white border border-gray-100 shadow-sm flex items-center px-4 py-3">
              <FaClock className="text-gray-400 mr-3" />
              <input 
                type="time" 
                className="w-full bg-transparent outline-none text-gray-600 text-sm cursor-pointer"
              />
            </div>

            {/* Submit Button */}
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full md:w-auto flex-grow-0 bg-[#E65C00] text-white px-10 py-3 text-sm font-bold tracking-wider hover:bg-[#cc5200] transition-colors whitespace-nowrap"
            >
              BOOK TABLE
            </motion.button>
          </form>
          
        </div>
      </div>
      
    </div>
  );
};

export default Banner;
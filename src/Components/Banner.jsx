import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import kebab from '../Images/kebab.avif';
import burgar from '../Images/Juicy.png';
const FoodBanner = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="relative min-h-[600px] lg:h-[90vh] w-full bg-[#f3e8d6] overflow-hidden flex items-center">
      
      {/* Background Decorative Brush/Shape */}
      <div className="absolute inset-0 z-0 opacity-50">
        <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-[#ebdcb2]">
          <path d="M780,250 C850,300 950,400 900,600 C850,800 600,900 400,850 C200,800 100,600 150,400 C200,200 400,100 600,150 C700,180 730,220 780,250 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-left"
          >
            <motion.span 
              variants={fadeInUp}
              className="text-[#b91c1c] font-bold tracking-widest text-sm mb-4 block"
            >
              DELICIOUS FOOD
            </motion.span>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-[#0f172a] leading-tight mb-6"
            >
              SPECIAL FOODS FOR <br /> YOUR EATING
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-gray-600 text-lg max-w-lg mb-8"
            >
              Commodo ullamcorper a lacus vestibulum sed arcu non. Non blandit massa enim
              sem viverra aliquet eget sit amet tellus cras.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <button className="bg-[#f3a833] hover:bg-[#e29622] text-white font-bold py-4 px-10 rounded-md transition-all shadow-lg active:scale-95 uppercase text-sm">
                Pickup
              </button>
              <span className="font-bold text-gray-800">OR</span>
              <button className="bg-[#f3a833] hover:bg-[#e29622] text-white font-bold py-4 px-10 rounded-md transition-all shadow-lg active:scale-95 uppercase text-sm">
                Delivery
              </button>
            </motion.div>
          </motion.div>

          {/* Right Images */}
          <div className="relative flex justify-center items-center">
            {/* Background Circle behind the plate */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-[#e6d5b8] rounded-full -z-10"
            />

            <div className="relative flex flex-col md:flex-row items-center gap-4 lg:gap-0">
              {/* Plate Image */}
              <motion.div
                initial={{ x: 50, opacity: 0, rotate: 10 }}
                whileInView={{ x: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-20 w-64 md:w-80 lg:w-[450px]"
              >
                <img 
                  src={kebab} 
                  alt="Kebab Plate" 
                  className="drop-shadow-2xl"
                />
              </motion.div>

              {/* Burger Image */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="md:absolute -right-12 lg:-right-24 z-30 w-48 md:w-64 lg:w-[350px]"
              >
                <img 
                  src={burgar}
                  alt="Juicy Burger" 
                  className="drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating UI Element (The small icon box on the right) */}
      <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-4">
        <div className="bg-white p-3 rounded-md shadow-md cursor-pointer hover:bg-gray-50 transition-colors">
        <HiOutlineShoppingBag className="text-2xl text-gray-700" />
        </div>
      </div>
    </div>
  );
};

export default FoodBanner;
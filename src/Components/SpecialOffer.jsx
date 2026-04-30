import React from 'react';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaApple, FaPlay } from 'react-icons/fa';

const SpecialOfferPage = () => {
  return (
    <div className="w-full">
      {/* --- SECTION 1: TODAY SPECIAL OFFER (DARK BANNER) --- */}
      <section className="relative w-full min-h-[500px] bg-[#0b0d17] overflow-hidden flex items-center">
        {/* Background Image / Overlay */}
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop')` }}
        ></div>

        <div className="container mx-auto px-6 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <span className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
                Today Special Offer
              </span>
              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
                DELICIOUS <br /> FOOD WITH US.
              </h1>
              <button className="bg-[#f3a833] hover:bg-white hover:text-black transition-all duration-300 text-black font-bold py-3 px-8 rounded flex items-center gap-2 uppercase text-xs">
                <FaShoppingBag /> Order Now
              </button>
            </motion.div>

            {/* Right Content (Burger & Badge) */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Floating Badge */}
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: -15 }}
                animate={{ y: [0, -15, 0] }}
                transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 0.5 } }}
                className="absolute top-0 left-10 md:left-20 z-20 bg-yellow-400 p-4 rounded-full shadow-2xl flex flex-col items-center justify-center border-4 border-dashed border-pink-500 w-28 h-28"
              >
                <span className="text-[10px] font-bold text-pink-600">SUPER SALE</span>
                <span className="text-2xl font-black text-black leading-none">40%</span>
                <span className="text-[10px] font-bold text-black uppercase">Off</span>
              </motion.div>

              {/* Huge Burger Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <img 
                  src="https://static.vecteezy.com/system/resources/thumbnails/022/598/812/small_2x/tasty-beef-burger-with-splashing-cheese-and-sauce-isolated-on-transparent-background-png.png" 
                  alt="Special Burger" 
                  className="w-full max-w-[550px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: DOWNLOAD APP (LIGHT BANNER) --- */}
      <section className="relative w-full bg-[#f3e8d6] py-20 overflow-hidden">
        {/* Background "DOWNLOAD APP" Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
          <h2 className="text-[15vw] font-black whitespace-nowrap">DOWNLOAD APP</h2>
        </div>

        <div className="container mx-auto px-6 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side: Phone Mockup */}
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex justify-center"
            >
              {/* Decorative Brush Stroke behind phone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#f3a833] opacity-20 blur-3xl rounded-full"></div>
              
              <img 
                src="https://www.freeiconspng.com/uploads/iphone-x-front-view-png-1.png" 
                alt="App Mockup" 
                className="w-64 md:w-80 relative z-10 drop-shadow-2xl"
              />
              
              {/* Overlapping Food Elements */}
              <motion.img 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                src="https://png.pngtree.com/png-vector/20230331/ourmid/pngtree-gourmet-burgers-and-french-fries-png-image_6676150.png" 
                className="absolute bottom-10 -right-4 w-40 md:w-56 z-20 drop-shadow-lg"
                alt="Burger Decor"
              />
            </motion.div>

            {/* Right side: Text & Store Buttons */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] leading-tight mb-6">
                ARE YOU READY TO START <br /> YOUR ORDER?
              </h2>
              <p className="text-gray-600 mb-10 max-w-md">
                Commodo ullamcorper a lacus vestibulum sed arcu non. Non blandit massa enim
                sem viverra aliquet eget sit amet tellus cras.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="bg-[#f3a833] hover:bg-black hover:text-white transition-all text-white font-bold py-4 px-8 rounded-lg flex items-center gap-3 shadow-lg">
                  <FaApple className="text-2xl" />
                  <div className="text-left">
                    <p className="text-[10px] leading-none uppercase">Download on the</p>
                    <p className="text-lg leading-none">Apple Store</p>
                  </div>
                </button>

                <button className="bg-white hover:bg-black hover:text-white transition-all text-black border border-gray-200 font-bold py-4 px-8 rounded-lg flex items-center gap-3 shadow-lg">
                  <FaPlay className="text-xl" />
                  <div className="text-left">
                    <p className="text-[10px] leading-none uppercase">Get it on</p>
                    <p className="text-lg leading-none">Play Store</p>
                  </div>
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default SpecialOfferPage;
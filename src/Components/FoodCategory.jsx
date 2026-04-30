import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { HiFire } from 'react-icons/hi';
import { FiChevronLeft, FiChevronRight, FiArrowRightCircle } from 'react-icons/fi';
import drinks from '../Images/drinks.avif';
import burger from '../Images/burger.jpg';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const CategoryPage = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const categories = [
    { name: 'PIZZA', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400' },
    { name: 'DESSERT', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=400' },
    { name: 'BURGER', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400' },
    { name: 'DRINKS', img: 'https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&q=80&w=400' },
    { name: 'PASTA', img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      
      {/* --- HEADER SECTION --- */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <HiFire className="text-orange-500 text-3xl animate-pulse" />
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            OUR POPULAR CATEGORY
          </h2>
        </div>
        
        {/* Custom Navigation Buttons */}
        <div className="flex gap-2">
          <button 
            ref={prevRef}
            className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-md hover:bg-black hover:text-white transition-all shadow-sm"
          >
            <FiChevronLeft size={20} />
          </button>
          <button 
            ref={nextRef}
            className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-md hover:bg-black hover:text-white transition-all shadow-sm"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* --- SLIDER SECTION --- */}
      <div className="mb-12">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1.2}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 4 },
          }}
          className="category-swiper"
        >
          {categories.map((cat, index) => (
            <SwiperSlide key={index}>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative h-40 rounded-xl overflow-hidden cursor-pointer group"
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <h3 className="text-white font-bold text-xl tracking-widest">{cat.name}</h3>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* --- PROMO BANNERS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Promo - Burger (Takes 2 columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 bg-[#f9d5a7] rounded-2xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[320px]"
        >
          {/* Decorative Background Blob */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#f3c68b] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50" />
          
          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-6">
              THE BEST BURGER <br /> PLACE IN TOWN
            </h3>
            <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:gap-4 transition-all group">
              Order Now <FiArrowRightCircle className="text-xl group-hover:text-orange-600" />
            </button>
          </div>

          <div className="relative z-10 mt-8 md:mt-0">
            <img 
              src={burger} 
              alt="Burgers" 
              className="w-64 md:w-80 drop-shadow-2xl transform hover:rotate-3 transition-transform"
            />
          </div>
        </motion.div>

        {/* Right Promo - Drinks (Takes 1 column) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-[#c1e1c1] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px]"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4">
              GREAT VALUE <br /> MIXED DRINKS
            </h3>
            <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:gap-4 transition-all group">
              Order Now <FiArrowRightCircle className="text-xl group-hover:text-green-700" />
            </button>
          </div>

          <div className="absolute bottom-0 right-0 z-10">
            <img 
              src={drinks}
              alt="Drink" 
              className="w-48 md:w-56 drop-shadow-xl rounded-[20px] transform hover:rotate-3 transition-transform"
            />
          </div>
          {/* Decorative Green Blob */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#a3c9a3] rounded-full blur-2xl opacity-40" />
        </motion.div>

      </div>
    </div>
  );
};

export default CategoryPage;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaPlay, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  const reviews = [
    {
      id: 1,
      text: "I love that solvency lets us manage everything in one place. It's super helpful to be able to listen to voice samples, upload our own lists, and find quality salespeople that can grow with our team.",
      author: "INDIGO VIOLET",
      role: "CO - FOUNDER",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      text: "Excellent service and high-quality food. The platform is intuitive and makes managing our orders across multiple cities a breeze. Highly recommended for any food business.",
      author: "MARCUS REED",
      role: "OPERATIONS MANAGER",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    }
  ];

  const stats = [
    { label: "DISHES", value: "44" },
    { label: "LOCATION", value: "67" },
    { label: "CHEFS", value: "31" },
    { label: "CITIES", value: "119" }
  ];

  const nextSlide = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div className="w-full">
      {/* --- TOP REVIEWS SECTION --- */}
      <section className="relative w-full min-h-[500px] flex items-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')` }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-20 relative z-10 py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            
            {/* Review Card */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-[#050510] p-8 md:p-12 lg:w-2/3 relative rounded-sm shadow-2xl"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-[#f3a833]" />
                ))}
              </div>

              {/* Review Text Animation */}
              <div className="min-h-[160px] md:min-h-[120px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-gray-300 text-lg md:text-xl leading-relaxed italic"
                  >
                    "{reviews[current].text}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8">
                <img 
                  src={reviews[current].image} 
                  alt={reviews[current].author} 
                  className="w-12 h-12 rounded-full border-2 border-[#f3a833]"
                />
                <div>
                  <h4 className="text-white font-bold tracking-widest">{reviews[current].author}</h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-tighter">{reviews[current].role}</p>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="absolute bottom-6 right-6 flex gap-2">
                <button 
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full bg-[#f3a833] flex items-center justify-center hover:bg-white transition-colors group"
                >
                  <FaChevronLeft className="text-black group-hover:text-[#f3a833]" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full bg-[#f3a833] flex items-center justify-center hover:bg-white transition-colors group"
                >
                  <FaChevronRight className="text-black group-hover:text-[#f3a833]" />
                </button>
              </div>
            </motion.div>

            {/* Play Button Section */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="relative"
            >
              <button className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group">
                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20"></div>
                <FaPlay className="text-black text-2xl ml-1" />
              </button>
            </motion.div>

          </div>
        </div>

        {/* Floating Sidebar Icon */}
        <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-3 rounded shadow-lg border border-white/20">
             <div className="text-white rotate-90 font-bold text-sm tracking-tighter">OPTIONS</div>
        </div>
      </section>

      {/* --- BOTTOM STATS SECTION --- */}
      <section className="bg-[#f3e8d6] py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex flex-col items-center justify-center text-center group"
              >
                {/* Large Ghost Number Background */}
                <span className="absolute text-[80px] md:text-[120px] font-black text-black/5 select-none pointer-events-none transition-transform group-hover:scale-110">
                  {stat.value}
                </span>
                {/* Text Label */}
                <h3 className="relative z-10 text-lg md:text-xl font-black text-slate-800 tracking-widest">
                  {stat.label}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsSection;
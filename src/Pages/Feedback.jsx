import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight } from 'react-icons/hi';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const FeedbackSlider = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Customer feedback is the information, insights, issues, & input shared by your community about their experiences with your company, product, or services.",
      author: "Alonso D. Dowson",
      position: "CEO OF ALONSO CO."
    },
    {
      id: 2,
      quote: "The quality of food and the service provided was exceptional. It's rare to find such a perfect blend of atmosphere and culinary excellence.",
      author: "Maria Garcia",
      position: "FOOD CRITIC"
    }
  ];

  return (
    <section className="py-20 px-4 bg-white overflow-hidden">
      {/* --- HEADER --- */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Customers Feedback</h2>
        <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] max-w-md mx-auto leading-relaxed">
          It's the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.
        </p>
      </div>

      {/* --- SLIDER CONTAINER --- */}
      <div className="relative max-w-6xl mx-auto flex items-center gap-4">
        
        {/* Custom Navigation Left */}
        <button className="prev-btn hidden md:flex items-center justify-center w-10 h-10 border border-gray-200 text-gray-400 hover:text-[#E65C00] hover:border-[#E65C00] transition-all shrink-0">
          <HiOutlineArrowNarrowLeft size={20} />
        </button>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000 }}
          navigation={{
            prevEl: '.prev-btn',
            nextEl: '.next-btn',
          }}
          className="w-full"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-[#F9F9F9] relative px-8 py-16 md:px-20 md:py-24 text-center overflow-hidden">
                
                {/* Large Background Quote Marks */}
                <span className="absolute left-4 top-4 text-[120px] md:text-[200px] text-gray-200/50 font-serif leading-none select-none">“</span>
                <span className="absolute right-4 bottom-[-40px] text-[120px] md:text-[200px] text-gray-200/50 font-serif leading-none select-none">”</span>

                <div className="relative z-10">
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-lg md:text-2xl font-serif italic text-gray-800 leading-relaxed max-w-3xl mx-auto mb-10"
                  >
                    “ {item.quote} ”
                  </motion.p>
                  
                  <div className="w-full h-[1px] bg-gray-200 max-w-[400px] mx-auto mb-8"></div>

                  <h4 className="text-sm font-bold text-gray-900 mb-1">{item.author}</h4>
                  <p className="text-[#E65C00] text-[10px] font-black tracking-widest">{item.position}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Right */}
        <button className="next-btn hidden md:flex items-center justify-center w-10 h-10 border border-gray-200 text-gray-400 hover:text-[#E65C00] hover:border-[#E65C00] transition-all shrink-0">
          <HiOutlineArrowNarrowRight size={20} />
        </button>
      </div>

      {/* Mobile Navigation (Visible only on small screens) */}
      <div className="flex justify-center gap-4 mt-8 md:hidden">
        <button className="prev-btn flex items-center justify-center w-10 h-10 border border-gray-200 text-gray-400">
          <HiOutlineArrowNarrowLeft size={20} />
        </button>
        <button className="next-btn flex items-center justify-center w-10 h-10 border border-gray-200 text-gray-400">
          <HiOutlineArrowNarrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default FeedbackSlider;
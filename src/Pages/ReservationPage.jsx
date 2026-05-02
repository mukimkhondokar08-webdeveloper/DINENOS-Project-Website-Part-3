import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaChevronLeft, FaChevronRight, FaQuoteRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

const ReservationPage = () => {
  const partners = [
    "https://i.ibb.co/L6V2G9q/partner1.png",
    "https://i.ibb.co/vXm38Cj/partner2.png",
    "https://i.ibb.co/fD8L6hG/partner3.png",
    "https://i.ibb.co/0VvY8P1/partner4.png",
    "https://i.ibb.co/S6vC1Z3/partner5.png"
  ];

  const testimonials = [
    {
      id: 1,
      text: "Customer feedback is the information, insights, issues, and input shared by your community about their experience with your company, product, or services.",
      name: "Alene B. Henson",
      role: "Happy Customer"
    },
    {
      id: 2,
      text: "The ambiance and service were exceptional. Every detail in the reservation process was smooth and professional.",
      name: "John Doe",
      role: "Food Critic"
    }
  ];

  const inputStyle = "w-full bg-transparent border border-gray-200 p-3 text-sm outline-none focus:border-[#D15E0D] transition-colors";
  const labelStyle = "block text-[10px] font-bold tracking-widest uppercase mb-2 text-gray-700";

  return (
    <>
    <Navbar/>
    
        <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center text-white text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550966842-2862cb348d27?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10">
          <div className="flex justify-center gap-1 mb-4">
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D15E0D]"></div>
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D15E0D]"></div>
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D15E0D]"></div>
          </div>
          <p className="text-lg md:text-xl font-serif mb-2">Reservation</p>
          <h1 className="text-6xl md:text-8xl font-serif">Book Table</h1>
        </div>
      </section>

      {/* --- RESERVATION FORM --- */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div>
            <label className={labelStyle}>Number of Guest *</label>
            <select className={inputStyle}>
              <option>Person</option>
              <option>2 Person</option>
              <option>4 Person</option>
            </select>
          </div>
          <div>
            <label className={labelStyle}>Select Date *</label>
            <input type="date" className={inputStyle} />
          </div>
          <div>
            <label className={labelStyle}>Select Time *</label>
            <input type="time" className={inputStyle} />
          </div>

          <div>
            <label className={labelStyle}>First Name *</label>
            <input type="text" placeholder="Full Name" className={inputStyle} />
          </div>
          <div>
            <label className={labelStyle}>Email Address *</label>
            <input type="email" placeholder="Email Address" className={inputStyle} />
          </div>
          <div>
            <label className={labelStyle}>Phone Number *</label>
            <input type="tel" placeholder="Phone Number" className={inputStyle} />
          </div>

          <div className="md:col-span-3">
            <label className={labelStyle}>Special Request *</label>
            <textarea placeholder="Message" rows="5" className={`${inputStyle} resize-none`}></textarea>
          </div>

          <div className="md:col-span-3 flex justify-center mt-4">
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: '#b04e0a' }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#D15E0D] text-white px-10 py-4 text-[11px] font-black tracking-[0.3em] uppercase transition-colors"
            >
              Book Reservation
            </motion.button>
          </div>
        </motion.form>
      </section>

      {/* --- SLIDER & VIDEO SECTION --- */}
      <section className="relative min-h-[700px] flex items-end justify-center pb-20 px-6">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Video Play Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.button 
            whileHover={{ scale: 1.2 }}
            className="w-16 h-16 bg-[#D15E0D] rounded-full flex items-center justify-center text-white pointer-events-auto shadow-2xl"
          >
            <FaPlay className="ml-1" />
          </motion.button>
        </div>

        {/* Testimonial Slider Box */}
        <div className="relative z-10 w-full max-w-4xl">
          <div className="bg-[#D15E0D] p-6 flex flex-wrap justify-center items-center gap-8 md:gap-12 rounded-t-sm">
            {partners.map((p, i) => (
              <img key={i} src={p} alt="partner" className="h-6 md:h-8 object-contain brightness-0 invert opacity-80" />
            ))}
          </div>

          <div className="bg-white p-8 md:p-12 relative shadow-2xl overflow-hidden">
            <div className="absolute -top-6 right-8 w-12 h-12 bg-[#D15E0D] flex items-center justify-center text-white">
              <FaQuoteRight />
            </div>
            
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                nextEl: '.next-btn',
                prevEl: '.prev-btn',
              }}
              autoplay={{ delay: 5000 }}
              loop={true}
              className="relative"
            >
              {testimonials.map((t) => (
                <SwiperSlide key={t.id} className="text-center">
                  <div className="flex justify-center gap-1 mb-6">
                    <div className="w-1 h-1 rotate-45 bg-[#D15E0D]"></div>
                    <div className="w-1 h-1 rotate-45 bg-[#D15E0D]"></div>
                    <div className="w-1 h-1 rotate-45 bg-[#D15E0D]"></div>
                  </div>
                  <p className="text-gray-600 font-serif italic text-lg md:text-xl leading-relaxed mb-8">
                    "{t.text}"
                  </p>
                  <h4 className="font-bold text-xs tracking-widest uppercase text-gray-900">{t.name}</h4>
                  <p className="text-[#D15E0D] text-[10px] font-bold tracking-widest mt-1 uppercase">{t.role}</p>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Arrows */}
            <button className="prev-btn absolute top-1/2 -translate-y-1/2 left-4 z-20 text-gray-300 hover:text-[#D15E0D] transition-colors">
              <FaChevronLeft size={20}/>
            </button>
            <button className="next-btn absolute top-1/2 -translate-y-1/2 right-4 z-20 text-gray-300 hover:text-[#D15E0D] transition-colors">
              <FaChevronRight size={20}/>
            </button>
          </div>
        </div>
      </section>
      
    </div>
    
    <Footer/>
    
    
    
    </>
  );
};

export default ReservationPage;
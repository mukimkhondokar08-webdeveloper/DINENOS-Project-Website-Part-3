import React from 'react';
import { motion } from 'framer-motion';
import { FaUtensils, FaConciergeBell, FaClock, FaCalendarAlt } from 'react-icons/fa';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const AboutPage = () => {
  const services = [
    {
      id: 1,
      icon: <FaUtensils className="text-4xl text-[#E65C00]" />,
      title: "Popular Dishes",
      desc: "They common forever elegant & exquisite style and excellent service."
    },
    {
      id: 2,
      icon: <FaConciergeBell className="text-4xl text-[#E65C00]" />,
      title: "Best & Clean Foods",
      desc: "They common forever elegant & exquisite style and excellent service."
    },
    {
      id: 3,
      icon: <FaClock className="text-4xl text-[#E65C00]" />,
      title: "24/7 Open Hotel",
      desc: "They common forever elegant & exquisite style and excellent service."
    }
  ];

  return (
    <>
    <Navbar/>

       <div className="w-full bg-white font-sans selection:bg-[#E65C00] selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070')" }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-1 mb-4"
          >
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>)}
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg font-serif mb-2">Since From 2000</motion.p>
          <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="text-6xl md:text-8xl font-serif">About Us</motion.h1>
        </div>
      </section>

      {/* --- STORY SECTION --- */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative inline-block mb-12"
        >
          <img 
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200" 
            alt="Interior" 
            className="rounded-sm shadow-2xl max-w-full h-auto"
          />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-3 rounded-full shadow-xl border border-gray-100">
            <div className="w-16 h-16 border-2 border-dotted border-[#E65C00] rounded-full flex items-center justify-center text-[8px] font-bold text-[#E65C00] uppercase leading-tight">
              Welcome<br/>To Our<br/>Restaurant
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gray-200"></div>
            <span className="text-[#E65C00] text-xl">❦</span>
            <div className="h-[1px] w-12 bg-gray-200"></div>
          </div>
          <p className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed">
            A distinctive, well-preserved and comfortable space, high-quality products, authentic cuisine, food & drinks are done flawlessly.
          </p>
        </motion.div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="py-20 bg-gray-50/50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif mb-4">Our Services</h2>
            <p className="text-gray-500 text-sm max-w-sm mx-auto">It's the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, idx) => (
              <motion.div 
                key={s.id}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-sm text-center shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="inline-flex mb-6 p-4 rounded-full bg-orange-50 group-hover:bg-[#E65C00] transition-colors duration-300">
                   {React.cloneElement(s.icon, { className: "text-4xl text-[#E65C00] group-hover:text-white transition-colors" })}
                </div>
                <h3 className="text-xl font-serif mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{s.desc}</p>
                <button className="text-[10px] font-bold tracking-widest uppercase border-b border-gray-200 pb-1 hover:border-[#E65C00] transition-colors">Read More</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA BANNER --- */}
      <section className="bg-[#E65C00] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-white text-3xl font-serif">
            Book Your Table Today. <span className="underline underline-offset-8 decoration-1">Book Now!</span>
          </h2>

          <a href='/reservation'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 shadow-lg"
          >
            <FaCalendarAlt /> Book A Table
          </a>
        </div>
      </section>

    </div> 
    
    
    
    
    <Footer/>
    
    
    
    </>
  );
};

export default AboutPage;
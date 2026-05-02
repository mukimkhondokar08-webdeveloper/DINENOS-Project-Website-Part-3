import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaBehance, FaYoutube, FaLinkedinIn, FaArrowRight } from 'react-icons/fa';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

const ContactPage = () => {
  const inputStyle = "w-full bg-white border border-gray-200 p-3 text-xs outline-none focus:border-[#E65C00] transition-colors mb-4";
  const socialIconStyle = "text-gray-400 hover:text-[#E65C00] transition-colors cursor-pointer text-xs";

  return (
    <>
    <Navbar/>
    
      <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[350px] md:h-[450px] flex flex-col items-center justify-center text-white text-center px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-1 mb-4"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
            ))}
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl font-serif mb-2"
          >
            Get In Touch
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* --- MAP SECTION --- */}
      <section className="relative -mt-16 md:-mt-24 px-4 z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto h-[300px] md:h-[400px] bg-gray-100 shadow-2xl border-8 border-white overflow-hidden"
        >
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158857.7281065703!2d-0.24168147!3d51.5287718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon!5e0!3m2!1sen!2suk!4v1714594000000!5m2!1sen!2suk&maptype=roadmap&style=feature:all|element:labels|visibility:on&style=feature:geometry|color:0x212121&style=feature:water|color:0x000000"
            className="w-full h-full grayscale"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>
      </section>

      {/* --- CONTACT INFO & FORM SECTION --- */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          
          {/* Left Column: Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif text-gray-900 mb-4">Catch Us Here 24/7</h2>
            <p className="text-gray-400 text-xs leading-relaxed mb-8 max-w-sm">
              It's the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="space-y-1 text-[11px] font-bold text-gray-800">
                <p>10/D, New Ave 1000, New York</p>
                <p>888 999 000 11</p>
                <p className="text-gray-400">office@webmailfree.com</p>
              </div>
              <div className="space-y-1 text-[11px] font-bold text-gray-800">
                <p>Mon - Thu: 10 AM - 02 AM</p>
                <p>Fri - Sun: 10 AM - 03 AM</p>
                <div className="flex gap-3 pt-2">
                  <FaFacebookF className={socialIconStyle} />
                  <FaTwitter className={socialIconStyle} />
                  <FaBehance className={socialIconStyle} />
                  <FaYoutube className={socialIconStyle} />
                  <FaLinkedinIn className={socialIconStyle} />
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ gap: '1.5rem' }}
              className="flex items-center gap-4 text-[10px] font-black tracking-[0.3em] uppercase border border-gray-200 px-6 py-3 hover:bg-gray-50 transition-colors"
            >
              Get Direction <FaArrowRight size={10} className="text-[#E65C00]" />
            </motion.button>
          </motion.div>

          {/* Right Column: Form */}
          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <input type="text" placeholder="Your Name" className={inputStyle} />
            <input type="email" placeholder="Email" className={inputStyle} />
            <textarea placeholder="Message" rows="5" className={`${inputStyle} resize-none`}></textarea>
            
            <div className="flex justify-start">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: '#cc5200' }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#E65C00] text-white px-8 py-3 text-[10px] font-black tracking-[0.3em] uppercase transition-colors"
              >
                Submit →
              </motion.button>
            </div>
          </motion.form>

        </div>
      </section>
      
    </div>
    
    <Footer/>
    
    
    
    
    </>
  );
};

export default ContactPage;
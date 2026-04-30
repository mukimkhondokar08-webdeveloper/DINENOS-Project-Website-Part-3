import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaCalendarAlt, 
  FaChevronUp 
} from 'react-icons/fa';
import { GiMeal } from 'react-icons/gi';

const Footer = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050510] text-white pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* --- MAIN FOOTER GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
        >
          {/* Column 1: Logo & About */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                 <div className="relative">
                    <GiMeal className="text-[#f3a833] text-4xl" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-pulse" />
                 </div>
              </div>
              <h2 className="text-2xl font-black tracking-tighter">RESTINA</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Cras incident lobotids feudist makes viramas sagittas eu valuta.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-9 h-9 flex items-center justify-center border border-gray-800 rounded hover:bg-[#f3a833] hover:border-[#f3a833] transition-all duration-300"
                >
                  <Icon size={14} className="text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Our Menu */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-8 tracking-tight uppercase">Our Menu</h3>
            <ul className="space-y-4">
              {['Breakfast', 'Lunch', 'Dinner', 'Vegetable', 'Korean Food'].map((item) => (
                <li key={item} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#f3a833] transition-colors" />
                  <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Resources */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-8 tracking-tight uppercase">Resources</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Contact', 'Blog', 'Services'].map((item) => (
                <li key={item} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-[#f3a833] transition-colors" />
                  <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Recent Posts */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-8 tracking-tight uppercase">Recent Post</h3>
            <div className="space-y-6">
              {[
                {
                  date: '12 FEBRUARY 2026',
                  title: 'THE WONDERS OF THAI CUISINE SWEET, SALTY & SOUR',
                  img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=100&h=100&fit=crop'
                },
                {
                  date: '12 FEBRUARY 2026',
                  title: 'PAIRING WINE WITH INDIAN FOOD: TIPS FROM A SOMMELIER',
                  img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=100&h=100&fit=crop'
                }
              ].map((post, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <img src={post.img} className="w-16 h-16 rounded-lg object-cover" alt="post" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase">
                      <FaCalendarAlt className="text-[#f3a833]" /> {post.date}
                    </div>
                    <h4 className="text-[11px] font-black leading-tight group-hover:text-[#f3a833] transition-colors">
                      {post.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* --- SUBSCRIPTION BANNER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0a0a1d] border border-white/5 rounded-xl p-6 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6"
        >
          <h3 className="text-2xl font-black tracking-tight">Subscription News</h3>
          <div className="flex w-full lg:w-auto bg-[#13132b] rounded-md overflow-hidden p-1 border border-white/10">
            <input 
              type="email" 
              placeholder="Email" 
              className="bg-transparent px-4 py-2 w-full lg:w-64 focus:outline-none text-sm text-gray-300"
            />
            <button className="bg-[#f3a833] hover:bg-[#e29622] text-black font-bold text-[11px] uppercase px-8 py-3 rounded transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </motion.div>

        {/* --- COPYRIGHT --- */}
        <div className="mt-10 pt-10 border-t border-white/5 text-center">
          <p className="text-gray-500 text-[11px] uppercase font-bold tracking-widest">
            Copyright © RESTINA 2026. All Rights Reserved
          </p>
        </div>
      </div>

      {/* --- BACK TO TOP BUTTON --- */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-10 h-10 bg-[#b91c1c] text-white rounded-full flex items-center justify-center hover:bg-black transition-all shadow-lg z-50 animate-bounce"
      >
        <FaChevronUp size={14} />
      </button>
    </footer>
  );
};

export default Footer;
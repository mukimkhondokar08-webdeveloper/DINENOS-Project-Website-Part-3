import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, FaTwitter, FaBehance, FaYoutube, FaLinkedinIn, 
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight, FaChevronRight 
} from 'react-icons/fa';
import { MdKeyboardDoubleArrowUp } from 'react-icons/md';

const Footer = () => {
  const galleryImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1550966842-2862cb348d27?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=150&h=150&fit=crop",
  ];

  const menuLinks = ["About Us", "Our Menu", "Pricing Plan", "How It Works", "Contact Us"];

  return (
    <footer className="bg-[#D15E0D] text-white font-sans relative overflow-hidden">
      
      {/* --- TOP BRANDING & SOCIAL BAR --- */}
      <div className="border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Logo Section */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-serif tracking-widest border-b border-t py-1 border-white/40">DINENOS</h1>
            <p className="text-[10px] tracking-[0.3em] mt-1 opacity-80 uppercase">Fast Food & Restha</p>
          </div>

          {/* Quick Info */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 text-center">
            <div>
              <p className="text-[10px] font-bold tracking-widest opacity-70 uppercase mb-1">Book a Table</p>
              <p className="text-xl font-bold">888 999 000 11</p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest opacity-70 uppercase mb-1">Opening Hours</p>
              <p className="text-xl font-bold">08:00 AM – 12:00 PM</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {[FaFacebookF, FaTwitter, FaBehance, FaYoutube, FaLinkedinIn].map((Icon, idx) => (
              <motion.a
                key={idx}
                whileHover={{ y: -3, backgroundColor: 'white', color: '#D15E0D' }}
                href="#"
                className="w-10 h-10 border border-white/30 flex items-center justify-center rounded-sm transition-colors"
              >
                <Icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* --- MAIN FOOTER CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-20 relative">
        
        {/* Background Decorative Graphic (Mimicking the leaf/lemon vector) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="white">
            <path d="M100 20C60 20 20 60 20 100S60 180 100 180 180 140 180 100 140 20 100 20ZM100 160C66.9 160 40 133.1 40 100S66.9 40 100 40 160 66.9 160 100 133.1 160 100 160Z" />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Get In Touch */}
          <div>
            <h3 className="text-lg font-bold border-b-2 border-white w-fit pb-1 mb-8 uppercase tracking-wider">Get In Touch</h3>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-4 opacity-90">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>Silk St, Barbican, London E2Y, UK</span>
              </li>
              <li className="flex items-center gap-4 opacity-90">
                <FaPhoneAlt className="flex-shrink-0" />
                <span>+39-055-123456</span>
              </li>
              <li className="flex items-center gap-4 opacity-90">
                <FaEnvelope className="flex-shrink-0" />
                <span>booking@webexample.com</span>
              </li>
            </ul>
            <button className="mt-8 flex items-center gap-2 text-xs font-bold tracking-widest uppercase hover:gap-4 transition-all">
              Get Direction <FaArrowRight size={10} />
            </button>
          </div>

          {/* Column 2: Pages */}
          <div>
            <h3 className="text-lg font-bold border-b-2 border-white w-fit pb-1 mb-8 uppercase tracking-wider">Pages</h3>
            <ul className="space-y-4 text-sm font-medium">
              {menuLinks.map((link) => (
                <li key={link} className="hover:translate-x-2 transition-transform cursor-pointer opacity-90">{link}</li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Menu */}
          <div>
            <h3 className="text-lg font-bold border-b-2 border-white w-fit pb-1 mb-8 uppercase tracking-wider">Featured Menu</h3>
            <ul className="space-y-4 text-sm font-medium">
              {menuLinks.map((link) => (
                <li key={link} className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer opacity-90">
                  <FaChevronRight size={10} /> {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Gallery */}
          <div>
            <div className="grid grid-cols-3 gap-2">
              {galleryImages.map((img, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square overflow-hidden rounded-sm"
                >
                  <img src={img} alt="Gallery item" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* --- COPYRIGHT BAR --- */}
      <div className="bg-black/10 py-6 text-center text-xs font-medium tracking-wide opacity-80">
        Copyright @2023 Dinenos by <span className="font-bold">ReactThemes</span>
      </div>

      {/* --- SCROLL TO TOP --- */}
      <motion.button 
        whileHover={{ y: -5 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute bottom-16 right-8 w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-[#D15E0D] rounded-full flex items-center justify-center transition-colors shadow-xl"
      >
        <MdKeyboardDoubleArrowUp size={24} />
      </motion.button>

    </footer>
  );
};

export default Footer;
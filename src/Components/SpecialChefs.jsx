import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEye } from 'react-icons/fa';
import { GiForkKnifeSpoon } from 'react-icons/gi';

const ChefsPage = () => {
  const chefs = [
    {
      id: 1,
      name: 'NATHANEAL DOWN',
      role: 'Main Chef',
      image: 'https://img.freepik.com/free-photo/portrait-male-chef-looking-at-camera_23-2148763155.jpg?t=st=1721010000~exp=1721013600~hmac=...', // Replace with local image
    },
    {
      id: 2,
      name: 'PELICAN STEVE',
      role: 'Executive Chef',
      image: 'https://img.freepik.com/free-photo/female-chef-showing-dish_23-2148763143.jpg',
    },
    {
      id: 3,
      name: 'DYLAN MERINGUE',
      role: 'Master Chef',
      image: 'https://img.freepik.com/free-photo/medium-shot-chef-posing-with-arms-crossed_23-2148763168.jpg',
    },
    {
      id: 4,
      name: 'FERGUS DOUCHEBAG',
      role: 'Executive Chef',
      image: 'https://img.freepik.com/free-photo/smiling-female-chef-pointing-sideways_23-2148763132.jpg',
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-white py-20 px-4 md:px-10">
      {/* --- HEADER --- */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] uppercase tracking-wide">
          Meet Our Special Chefs
        </h2>
      </div>

      {/* --- CHEFS GRID --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {chefs.map((chef) => (
          <motion.div
            key={chef.id}
            variants={cardVariants}
            whileHover={{ y: -10 }}
            className="relative bg-white rounded-xl overflow-hidden shadow-lg group"
          >
            {/* Top Half: Image Section */}
            <div className="relative bg-[#f1f5f9] h-80 overflow-hidden">
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              {/* Role Badge */}
              <div className="absolute bottom-0 left-0 bg-[#a11d21] text-white text-[10px] font-bold px-4 py-2 uppercase tracking-tighter">
                {chef.role}
              </div>
            </div>

            {/* Bottom Half: Info Section */}
            <div className="p-6 relative">
              <h3 className="text-lg font-black text-slate-800 mb-4 tracking-tight">
                {chef.name}
              </h3>

              {/* Social Icons */}
              <div className="flex gap-2">
                {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded text-gray-400 hover:bg-[#a11d21] hover:text-white hover:border-[#a11d21] transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>

              {/* Decorative Cutlery Background Icon */}
              <div className="absolute bottom-4 right-4 opacity-10 -rotate-45">
                <GiForkKnifeSpoon size={50} className="text-gray-400" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* --- BUTTON --- */}
      <div className="flex justify-center mt-16">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#f3a833] hover:bg-[#e29622] text-white px-8 py-4 rounded-md font-bold uppercase text-xs flex items-center gap-2 transition-all shadow-[0_4px_15px_rgba(243,168,51,0.4)]"
        >
          <FaEye />
          View All Chef
        </motion.button>
      </div>
    </div>
  );
};

export default ChefsPage;
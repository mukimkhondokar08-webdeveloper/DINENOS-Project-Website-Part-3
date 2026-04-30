import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa';

const BlogSection = () => {
  const blogPosts = [
    {
      id: 1,
      category: 'BURGER',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop',
      date: 'FEBRUARY 12, 2026',
      author: 'CHRIS',
      title: 'WHAT IS THE DIFFERENCE BETWEEN HAMBURGERS & BURGERS?',
    },
    {
      id: 2,
      category: 'BURGER',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
      date: 'FEBRUARY 12, 2026',
      author: 'CHRIS',
      title: 'PAIRING WINE WITH INDIAN FOOD: TIPS FROM A SOMMELIER',
    },
    {
      id: 3,
      category: 'BURGER',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop',
      date: 'FEBRUARY 12, 2026',
      author: 'CHRIS',
      title: 'THE WONDERS OF THAI CUISINE SWEET, SALTY & SOUR',
    },
  ];

  return (
    <section className="bg-white py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        
        {/* --- SECTION TITLE --- */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] uppercase tracking-tighter">
            Our Latest News & Article
          </h2>
        </motion.div>

        {/* --- BLOG GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square lg:aspect-[4/3.5] border border-gray-100 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-[#f3a833] text-white text-[10px] font-bold px-3 py-1 rounded-sm tracking-widest uppercase">
                  {post.category}
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-[#b91c1c] text-xs" />
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{post.date}</span>
                </div>
                <span className="text-[#b91c1c] text-xs">•</span>
                <div className="flex items-center gap-2">
                  <FaUser className="text-[#b91c1c] text-xs invisible" /> {/* Space placeholder for layout */}
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{post.author}</span>
                </div>
              </div>

              {/* Headline */}
              <h3 className="text-lg md:text-xl font-black text-slate-900 leading-tight mb-6 transition-colors group-hover:text-[#b91c1c]">
                {post.title}
              </h3>

              {/* Read More Link */}
              <div className="flex items-center gap-2 border-b border-black w-fit pb-1 group-hover:border-[#b91c1c] transition-all">
                <span className="text-[11px] font-black uppercase tracking-widest group-hover:text-[#b91c1c]">Read More</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform group-hover:text-[#b91c1c]" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;
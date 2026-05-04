import React from 'react';
import { motion } from 'framer-motion';
import { FaRegComments, FaRegUser } from 'react-icons/fa';

const blogPosts = [
  {
    id: 1,
    date: "02",
    month: "MAR",
    category: "FAST FOOD",
    title: "Love and food: It is all about dinenos restaurant",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop",
    color: "bg-[#E65C00]"
  },
  {
    id: 2,
    date: "02",
    month: "MAR",
    category: "RICE CURRY",
    title: "Food is the foundation of true happiness",
    image: "https://media.istockphoto.com/id/499376971/photo/delicious-portion-of-fresh-salmon-fillet-with-aromatic-herbs.jpg?s=612x612&w=0&k=20&c=q39-CbVJ4JGqQs4hjqkhzSNyvy7tlxjvn5NqVFayW0Q=",
    color: "bg-[#FFB400]"
  },
  {
    id: 3,
    date: "13",
    month: "FEB",
    category: "DINNER",
    title: "Enjoy an exceptional journey of taste of joy.",
    image: "https://thumbs.dreamstime.com/b/delicious-burger-flying-ingredients-isolated-dark-background-food-levitation-concept-high-resolution-image-359311310.jpg",
    color: "bg-[#E65C00]"
  }
];

const BlogSection = () => {
  return (
    <section className="bg-white py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER SECTION --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-2 h-2 rotate-45 bg-[#E65C00]"></div>
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4 tracking-tight">
            Blog & Insights
          </h2>
          <p className="text-gray-500 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            It's the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean in the big air.
          </p>
        </motion.div>

        {/* --- BLOG GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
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
              <div className="relative overflow-hidden mb-6 aspect-[4/5] shadow-lg">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Decorative White Border (As seen in image) */}
                <div className="absolute inset-4 border border-white/30 pointer-events-none"></div>

                {/* Date Badge */}
                <div className={`absolute top-0 right-0 ${post.color} text-white px-4 py-3 text-center min-w-[70px]`}>
                  <span className="block text-2xl font-serif leading-none">{post.date}</span>
                  <span className="block text-[10px] font-bold tracking-widest mt-1">{post.month}</span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-[#E65C00] tracking-[0.2em] uppercase">
                  {post.category}
                </span>
                <h3 className="text-xl font-serif text-gray-900 leading-tight group-hover:text-[#E65C00] transition-colors">
                  {post.title}
                </h3>
                
                {/* Meta Info (Hidden in image, but standard for blogs) */}
                <div className="flex items-center gap-6 pt-2 text-gray-400 text-[11px] font-bold uppercase tracking-widest">
                   <div className="flex items-center gap-2">
                      <FaRegUser className="text-[#E65C00]" />
                      <span>By Admin</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <FaRegComments className="text-[#E65C00]" />
                      <span>3 Comments</span>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;
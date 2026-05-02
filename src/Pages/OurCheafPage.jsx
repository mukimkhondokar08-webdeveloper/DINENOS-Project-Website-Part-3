import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

const ChefsPage = () => {
  const chefs = [
    { id: 1, name: "Allen Cogney", role: "Manager", img: "https://i.ibb.co/vYm6vjV/chef1.jpg" },
    { id: 2, name: "Damian Wyatt", role: "Executive", img: "https://i.ibb.co/0fV4S2H/chef2.jpg" },
    { id: 3, name: "Jon Root", role: "Head Chef", img: "https://i.ibb.co/mH6vK6n/chef3.jpg" },
    { id: 4, name: "Benny Brook", role: "Chef", img: "https://i.ibb.co/YyYfG7p/chef4.jpg" },
    { id: 5, name: "David Warner", role: "Kitchen", img: "https://i.ibb.co/N1mBfT4/chef5.jpg" },
    { id: 6, name: "Josh Bell", role: "Assistant Chef", img: "https://i.ibb.co/hZz0VfX/chef6.jpg" },
    { id: 7, name: "Karen Lane", role: "Cook", img: "https://i.ibb.co/sK6X6XG/chef7.jpg" },
    { id: 8, name: "Jhon Wilson", role: "Kitchen", img: "https://i.ibb.co/xS7vC7X/chef8.jpg" },
  ];

  return (
    <>
    <Navbar/>
    
        <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[350px] md:h-[450px] flex flex-col items-center justify-center text-white text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10">
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
            ))}
          </div>
          <p className="text-lg md:text-xl font-serif mb-2">Senior Chefs</p>
          <h1 className="text-6xl md:text-8xl font-serif">Team of Chefs</h1>
        </div>
      </section>

      {/* --- CHEF GRID SECTION --- */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {chefs.map((chef) => (
            <motion.div 
              key={chef.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative overflow-hidden mb-4 bg-gray-100 aspect-[4/5]">
                <img 
                  src={chef.img} 
                  alt={chef.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                {/* Social Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaFacebookF className="text-white cursor-pointer hover:text-[#E65C00]" />
                  <FaTwitter className="text-white cursor-pointer hover:text-[#E65C00]" />
                  <FaInstagram className="text-white cursor-pointer hover:text-[#E65C00]" />
                </div>
                {/* Orange tag decor */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#E65C00] translate-y-1.5"></div>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900">{chef.name}</h3>
              <p className="text-[10px] font-bold text-[#E65C00] uppercase tracking-widest mt-1">{chef.role}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center mt-16">
          <button className="border border-gray-200 px-8 py-3 text-[10px] font-black tracking-[0.3em] uppercase hover:bg-gray-50 transition-colors">
            Show More Chefs
          </button>
        </div>
      </section>

      {/* --- ATMOSPHERE / VIDEO STRIP --- */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550966842-2862cb348d27?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.2 }}
          className="relative z-10 w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#E65C00] shadow-2xl"
        >
          <FaPlay className="ml-1" />
        </motion.button>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side: Image Experience Box */}
          <div className="relative flex justify-center">
             <div className="relative w-72 h-72">
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500" alt="food" className="w-full h-full object-cover" />
                <div className="absolute -bottom-6 -left-6 bg-[#E65C00] p-8 text-white text-center shadow-xl">
                  <h2 className="text-4xl font-serif">30.</h2>
                  <p className="text-[8px] font-bold tracking-[0.2em] uppercase mt-1">Years of Experience</p>
                </div>
             </div>
          </div>

          {/* Right Side: Progress Bars */}
          <div>
            <div className="mb-8">
              <h4 className="font-serif italic text-[#E65C00] text-sm mb-1">Our Skills</h4>
              <h2 className="text-3xl font-serif text-gray-900 uppercase tracking-tight">Our Skillset of Chefs</h2>
            </div>
            
            <div className="space-y-6">
              {[
                { label: "Italian Food", value: "85%" },
                { label: "French Food", value: "92%" },
                { label: "Chinese Food", value: "78%" }
              ].map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                    <span>{skill.label}</span>
                    <span>{skill.value}</span>
                  </div>
                  <div className="w-full h-1 bg-gray-100">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.value }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="h-full bg-[#E65C00]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
    </div>
    
    
    
    
    <Footer/>
    
    
    </>
  );
};

export default ChefsPage;
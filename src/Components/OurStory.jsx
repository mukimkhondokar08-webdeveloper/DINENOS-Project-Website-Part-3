import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaQuoteLeft, FaQuoteRight, FaPlus, FaMinus } from 'react-icons/fa';
import { GiBarbecue, GiWineGlass, GiCookingPot, GiChefToque, } from 'react-icons/gi';

const OurStory = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const stats = [
    { icon: <GiBarbecue />, label: "BEST QUALITY" },
    { icon: <GiWineGlass />, label: "BEST PARTY" },
    { icon: <GiCookingPot />, label: "BEST FOOD" },
    { icon: <GiChefToque />, label: "BEST CHEF" },
    { icon: <GiChefToque />, label: "BEST SERVICE" },
  ];

  const faqs = [
    {
      question: "Will the food group prosper well?",
      answer: "If you haven't booked yet, check out our selection. What we serve is a direct reflection of our passion for authentic flavors and local ingredients."
    },
    { question: "What the restaurant motto?", answer: "Quality ingredients, exceptional service, and a memorable experience for every guest." },
    { question: "Are you open daily?", answer: "Yes, we are open seven days a week from 11:00 AM to 11:00 PM." }
  ];

  return (
    <div className="bg-white overflow-hidden">
      
      {/* --- VIDEO BANNER SECTION --- */}
      <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-fixed bg-center bg-cover bg-[#E65C00]">
          {/* <div className="absolute inset-0 bg-black/40"></div> */}
        </div>
        
        <div className="relative z-10 w-full flex items-center justify-center px-4">
          <div className="w-full max-w-4xl aspect-video rounded overflow-hidden shadow-xl">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/xPPLbEFbCAo?si=gawfZeXfQHxYFQoQ"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* --- STATS & QUOTE OVERLAY --- */}
      <div className="relative -mt-24 px-4 max-w-5xl mx-auto z-20 mt-[30px]">
        {/* Orange Stats Bar */}
        <div className="bg-[#E65C00] grid grid-cols-3 md:grid-cols-5 py-8 rounded-t-sm shadow-lg">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-white text-center px-2">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <span className="text-[10px] font-bold tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Testimonial Box */}
        <div className="bg-white p-8 md:p-12 shadow-xl relative border-b border-gray-100">
          <FaQuoteRight className="absolute top-0 right-0 text-[#E65C00] text-4xl translate-x-1/2 -translate-y-1/2 opacity-20" />
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]" />)}
          </div>
          <p className="text-gray-600 italic text-center text-sm md:text-base leading-loose max-w-2xl mx-auto">
            "Feedback is the information, insights, issues, & ideas by your community about their experience with your company, product, or services."
          </p>
          <div className="mt-6 text-center">
            <span className="text-xs font-black tracking-widest text-gray-900 uppercase">James T. Richard</span>
            <div className="w-10 h-[1px] bg-[#E65C00] mx-auto mt-2" />
          </div>
          <FaQuoteLeft className="absolute bottom-0 left-0 text-[#E65C00] text-4xl -translate-x-1/2 translate-y-1/2" />
        </div>
      </div>

      {/* --- FAQ / SOLID ANSWERS SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Accordion */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex gap-1 mb-4">
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]" />)}
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-8">GET SOLID ANSWERS</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-4">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)}
                  className="w-full flex justify-between items-center text-left py-2 group"
                >
                  <span className={`text-sm font-bold tracking-wide transition-colors ${activeFaq === idx ? 'text-[#E65C00]' : 'text-gray-700 group-hover:text-[#E65C00]'}`}>
                    {faq.question}
                  </span>
                  {activeFaq === idx ? <FaMinus className="text-[#E65C00] text-xs" /> : <FaPlus className="text-gray-400 text-xs" />}
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-500 text-xs leading-relaxed pt-2">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Overlapping Images */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Decorative frame */}
          <div className="absolute top-0 right-0 w-3/4 h-full border border-[#E65C00] translate-x-4 -translate-y-4 hidden md:block"></div>
          
          <div className="relative grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
              alt="Restaurant Table" 
              className="w-full h-64 object-cover shadow-xl mt-8"
            />
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" 
                alt="Fine Dining" 
                className="w-full h-40 object-cover shadow-xl"
              />
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
                alt="Plated Food" 
                className="w-full h-48 object-cover shadow-xl"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default OurStory;
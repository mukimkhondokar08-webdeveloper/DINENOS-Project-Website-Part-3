import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { GiBarbecue, GiWineGlass, GiCookingPot, GiFruitBowl } from 'react-icons/gi';
import { MdKeyboardDoubleArrowUp } from 'react-icons/md';

const menuItems = [
  { id: 1, name: 'Chicha Morada', price: '$33.00', img: 'https://beyondmeresustenance.com/wp-content/uploads/2019/07/Chicha-Morada-Recipe-4.jpg' },
  { id: 2, name: "Tommy's Margarita", price: '$30.00', img: 'https://www.cheersmrforbes.com/wp-content/uploads/2021/08/tommys-margarita.jpg' },
  { id: 3, name: 'Prickly Pear Tonic', price: '$15.00', img: 'https://www.northcanna.com/cdn/shop/files/NorthHighTonicsPricklyPearLimeTHCSeltzer2.png?v=1705720687' },
  { id: 4, name: 'Crispy Skin Chicken', price: '$15.00', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR03rhpD7AfUFwX3Fy6QN1e5H4Ns3RaEub78w&s' },
  { id: 5, name: 'Wild Mushroom Arancini', price: '$10.00',img: 'https://annasfamilykitchen.com/wp-content/uploads/2021/12/arancini.jpg' },
];

const MotionLink = motion(Link);

const WelcomeSection = () => {
  const navigate = useNavigate()
  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center py-16 px-4 md:px-8 lg:px-16 overflow-hidden">
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Image Section - [Ref: Screenshot 2026-05-01 220843.jpg] */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-4 flex justify-center"
        >
          <div className="relative group">
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1760&auto=format&fit=crop" 
              alt="Luxury Dish" 
              className="w-full max-w-[350px] h-[500px] object-cover shadow-2xl rounded-sm"
            />
            {/* Subtle border overlay */}
            <div className="absolute inset-4 border border-white/20 pointer-events-none"></div>
          </div>
        </motion.div>

        {/* Center Content Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="lg:col-span-4 text-center flex flex-col items-center"
        >
          {/* Decorative Ornament */}
          <div className="mb-6">
            <svg width="80" height="20" viewBox="0 0 100 20" fill="none" className="text-orange-400">
              <path d="M10 10C30 0 70 0 90 10M10 12C30 22 70 22 90 12" stroke="currentColor" strokeWidth="1" fill="none"/>
              <circle cx="50" cy="11" r="2" fill="currentColor"/>
            </svg>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 leading-tight mb-8 tracking-wide">
            WELCOME TO OUR<br />LUXURY RESTAURANT
          </h2>

          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-2 h-2 rotate-45 bg-gray-200"></div>
            ))}
          </div>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm mb-10 italic">
            It's the story of an everlasting love affair, Dieter Delicioz and the Atlantic Ocean. Our proximity to the abundant.
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-gray-200 px-8 py-3 text-xs font-bold tracking-widest text-gray-800 hover:bg-gray-900 hover:text-white transition-all uppercase"
          >
            Get Free Tour
          </motion.button>
        </motion.div>

        {/* Right Menu List Section */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="lg:col-span-4 space-y-6"
        >
          {menuItems.map((item) => (
            <MotionLink
              key={item.id}
              whileHover={{ x: 10 }}
              to={`/product/${item.id}`}
              state={{ product: item }}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-gray-100 flex items-center justify-center overflow-hidden rounded-sm">
                {item.img ? (
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="text-2xl text-gray-400 group-hover:text-orange-500 transition-colors">
                    {item.icon}
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-gray-800 font-serif text-lg group-hover:text-orange-600 transition-colors">
                  {item.name}
                </h4>
                <p className="text-orange-500 font-bold text-sm">{item.price}</p>
              </div>
            </MotionLink>
          ))}
        </motion.div>

      </div>

      {/* Floating Scroll to Top Button */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <button className="bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition-colors">
          <MdKeyboardDoubleArrowUp size={24} />
        </button>
      </motion.div>

    </div>
  );
};

export default WelcomeSection;
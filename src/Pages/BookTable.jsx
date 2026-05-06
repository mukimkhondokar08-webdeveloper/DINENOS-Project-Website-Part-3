import React from 'react';
import { motion } from 'framer-motion';

const TableBooking = () => {
  // Common styling for input containers and labels
  const labelStyle = "block text-white text-[10px] font-black uppercase tracking-widest mb-3";
  const inputStyle = "w-full bg-transparent border border-gray-800 p-4 text-gray-400 text-sm outline-none focus:border-[#E65C00] transition-colors appearance-none";

  return (
    <div className="w-full bg-[#111111] py-12 px-4 md:px-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          
          {/* Number of Guest */}
          <div className="w-full">
            <label className={labelStyle}>
              Number of Guest <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <select className={inputStyle}>
                <option>Person</option>
                <option value="1">1 Person</option>
                <option value="2">2 Persons</option>
                <option value="4">4 Persons</option>
                <option value="6">6+ Persons</option>
              </select>
              {/* Custom Arrow to match the screenshot style */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none flex flex-col gap-0.5">
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[4px] border-b-gray-500"></div>
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-gray-500"></div>
              </div>
            </div>
          </div>

          {/* Select Date */}
          <div className="w-full">
            <label className={labelStyle}>
              Select Date <span className="text-red-600">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Date" 
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => (e.target.type = "text")}
              className={inputStyle} 
            />
          </div>

          {/* Select Time */}
          <div className="w-full">
            <label className={labelStyle}>
              Select Time <span className="text-red-600">*</span>
            </label>
            <input 
              type="text" 
              placeholder="12:00 PM" 
              onFocus={(e) => (e.target.type = "time")}
              onBlur={(e) => (e.target.type = "text")}
              className={inputStyle} 
            />
          </div>

          {/* Submit Button */}
          <div className="w-full">
            <motion.button
              whileHover={{ backgroundColor: "#cc5200" }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#E65C00] text-white py-[18px] text-[11px] font-black uppercase tracking-[0.2em] transition-colors shadow-lg"
            >
              Book Reservation
            </motion.button>
          </div>

        </form>
      </motion.div>
    </div>
  );
};

export default TableBooking;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserFriends, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ReservationPage = () => {
  const [guest, setGuest] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({ guest: false, date: false, time: false, phone: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    toast.info('Sending reservation...');
    try {
      // Attempt to send SMS via backend endpoint. Implement /api/send-sms server-side.
      const res = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guest, date, time, phone }),
      });
      if (res.ok) {
        toast.success('Reservation booked and SMS sent!');
      } else {
        toast.success('Reservation booked. SMS could not be sent.');
      }
    } catch (err) {
      console.error('SMS send error:', err);
      toast.success('Reservation booked. SMS request failed.');
    } finally {
      setSubmitting(false);
    }

    // Clear form
    setGuest('');
    setDate('');
    setTime('');
    setPhone('');
  };

  const validateForm = () => {
    const newErrors = { guest: false, date: false, time: false, phone: false };
    let ok = true;

    if (!guest) { newErrors.guest = true; ok = false; }
    if (!date) { newErrors.date = true; ok = false; }
    if (!time) { newErrors.time = true; ok = false; }
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    if (!phone || !phoneRegex.test(phone)) { newErrors.phone = true; ok = false; }

    setErrors(newErrors);
    if (!ok) {
      toast.warn('Please complete required fields before booking.');
    }
    return ok;
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans">
      
      {/* --- LEFT SECTION: MAP --- */}
      <div className="w-full lg:w-[60%] h-[400px] lg:h-auto relative bg-gray-200">
        {/* Using a high-quality Mapbox/Google Maps placeholder style */}
        <iframe
          title="Restaurant Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158857.7281065703!2d-0.24168147!3d51.5287718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon!5e0!3m2!1sen!2suk!4v1714594000000!5m2!1sen!2suk&maptype=roadmap&style=feature:all|element:labels|visibility:on&style=feature:geometry|color:0x212121&style=feature:water|color:0x000000"
          className="w-full h-full grayscale opacity-80"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
        
        {/* "Open in Maps" Overlay Button (Mimicking image top-left) */}
        <div className="absolute top-4 left-4 z-10">
          <button className="bg-white/90 px-3 py-1.5 text-[10px] font-bold shadow-md hover:bg-white transition-colors uppercase border border-gray-200">
            Open In Maps ↗
          </button>
        </div>
      </div>

      {/* --- RIGHT SECTION: RESERVATION FORM --- */}
      <div className="w-full lg:w-[40%] bg-[#1A1A1A] text-white p-8 md:p-16 lg:p-20 flex flex-col justify-center">
        
        {/* Header Decor */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex gap-1 mb-6"
        >
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
          ))}
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-4xl font-serif tracking-widest mb-6"
        >
          MAKE RESERVATIONS
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-xs md:text-sm leading-relaxed mb-12 max-w-md"
        >
          A restaurant is a business that prepares and serves food and drinks to customers. Meals are generally served.
        </motion.p>

        {/* Booking Form */}
        <form className="space-y-8" onSubmit={handleSubmit}>
          
          {/* Guests Input */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-1">
              Number of Guest <span className="text-[#E65C00]">*</span>
            </label>
            <div className="relative group">
              <FaUserFriends className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#E65C00] transition-colors" />
              <select
                value={guest}
                onChange={(e) => setGuest(e.target.value)}
                className={`w-full bg-transparent border-b ${errors.guest ? 'border-red-500' : 'border-gray-800'} py-3 pl-8 text-sm outline-none focus:border-[#E65C00] transition-all cursor-pointer appearance-none`}
              >
                <option className="bg-[#1A1A1A]" value="">Person</option>
                <option className="bg-[#1A1A1A]" value="1">1 Person</option>
                <option className="bg-[#1A1A1A]" value="2">2 People</option>
                <option className="bg-[#1A1A1A]" value="4">4+ People</option>
              </select>
            </div>
          </div>

          {/* Date Input */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-1">
              Select Date <span className="text-[#E65C00]">*</span>
            </label>
            <div className="relative group">
              <FaCalendarAlt className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#E65C00] transition-colors" />
              <input 
                type="text" 
                placeholder="Date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => (e.target.type = "text")}
                className={`w-full bg-transparent border-b ${errors.date ? 'border-red-500' : 'border-gray-800'} py-3 pl-8 text-sm outline-none focus:border-[#E65C00] transition-all`}
              />
            </div>
          </div>

          {/* Time Input */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-1">
              Select Time <span className="text-[#E65C00]">*</span>
            </label>
            <div className="relative group">
              <FaClock className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#E65C00] transition-colors" />
              <input 
                type="text" 
                placeholder="Time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                onFocus={(e) => (e.target.type = "time")}
                onBlur={(e) => (e.target.type = "text")}
                className={`w-full bg-transparent border-b ${errors.time ? 'border-red-500' : 'border-gray-800'} py-3 pl-8 text-sm outline-none focus:border-[#E65C00] transition-all`}
              />
            </div>
          </div>

          {/* Phone Input (for SMS) */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-1">
              Phone Number (for SMS) <span className="text-[#E65C00]">*</span>
            </label>
            <div className="relative">
              <input
                type="tel"
                placeholder="e.g. +1234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full bg-transparent border-b ${errors.phone ? 'border-red-500' : 'border-gray-800'} py-3 pl-0 text-sm outline-none focus:border-[#E65C00] transition-all`}
              />
            </div>
          </div>

          {/* Submit Button */}
          <motion.button 
            whileHover={{ scale: 1.02, backgroundColor: '#cc5200' }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={submitting}
            className="w-full bg-[#E65C00] text-white py-4 text-[11px] font-black tracking-[0.3em] uppercase mt-4 transition-colors disabled:opacity-60"
          >
            {submitting ? 'Booking...' : 'Book Reservation'}
          </motion.button>
        </form>
        <ToastContainer position="top-right" autoClose={4000} />
      </div>

    </div>
  );
};

export default ReservationPage;
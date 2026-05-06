import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaChevronDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { calculateSubtotal, calculateTotal, formatPrice } from '../utils/price';

const CheckoutPage = () => {
  const inputStyle = "w-full border border-gray-100 p-3 text-[11px] outline-none focus:border-[#E65C00] transition-colors placeholder:text-gray-300 font-medium";
  const [cart, setCart] = useState([]);
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [houseNumberStreet, setHouseNumberStreet] = useState('')
  const [apartment, setApartment] = useState('')
  const [city, setCity] = useState('')
  const [postCode, setPostCode] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart') || '[]';
      let parsed;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
      const items = Array.isArray(parsed) ? parsed : [];
      setCart(items.map(i => ({ ...i, price: Number(i.price) || i.price || 0 })));
    } catch (err) {
      setCart([]);
    }
  }, []);

  const subtotal = calculateSubtotal(cart);
  const total = calculateTotal(cart, { shipping: 0, taxRate: 0 });
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    const isValid = validateFields()
    if (!isValid) return
    const orderId = `#ORD-${String(Date.now()).slice(-6)}`
    const date = new Date().toLocaleString()
    const order = {
      orderId,
      date,
      status: 'Confirmed',
      items: cart.map(i => ({ name: i.name || i.title || 'Item', qty: Number(i.quantity) || 1, price: Number(i.price) || 0, img: i.img || i.image || '' })),
      subtotal,
      shipping: 0,
      total
    }
    try {
      const customerName = `${firstName || ''} ${lastName || ''}`.trim() || 'Guest'
      const addressParts = [houseNumberStreet, apartment, city, postCode].filter(Boolean)
      order.customerName = customerName
      order.address = addressParts.join(', ')
      order.phone = phone || ''
      order.email = email || ''
      localStorage.setItem('currentOrder', JSON.stringify(order))
    } catch (err) {
      // ignore storage errors
    }
    toast.success('Order placed successfully')
    navigate('/order-details')
  }

  const validateFields = () => {
    const next = {}
    if (!firstName.trim()) next.firstName = 'First name is required'
    if (!lastName.trim()) next.lastName = 'Last name is required'
    if (!houseNumberStreet.trim()) next.houseNumberStreet = 'Street address is required'
    if (!city.trim()) next.city = 'City is required'
    if (!postCode.trim()) next.postCode = 'Post code is required'
    if (!phone.trim()) next.phone = 'Phone is required'
    else if (!/^[0-9()+\-\s]{7,}$/.test(phone.trim())) next.phone = 'Enter a valid phone number'
    if (!email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter a valid email'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  return (
    <>
    <Navbar/>
    <ToastContainer />
    
    
        <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[300px] md:h-[400px] flex flex-col items-center justify-center text-white text-center px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000')` }}
        >
          <div className="absolute inset-0 bg-black/75"></div>
        </div>

        <div className="relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-1 mb-4"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
            ))}
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl font-serif mb-2"
          >
            Checkout
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif"
          >
            Online Order
          </motion.h1>
        </div>
      </section>

      {/* --- CHECKOUT CONTENT --- */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        {/* Coupon/Login Bar */}
        <div className="w-full bg-gray-50 border-t-[3px] border-[#E65C00] p-4 flex items-center gap-3 mb-10">
          <FaCalendarAlt className="text-gray-400 text-sm" />
          <p className="text-[11px] font-medium text-gray-500">
            Have a coupon? <span className="text-[#E65C00] cursor-pointer hover:underline">Click here to enter your code</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left: Billing Details */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3"
          >
            <h2 className="text-xl font-serif mb-8 text-gray-900">Billing details</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input value={firstName} onChange={e => setFirstName(e.target.value)} type="text" placeholder="First Name*" className={`${inputStyle} ${errors.firstName ? 'border-red-500' : ''}`} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <input value={lastName} onChange={e => setLastName(e.target.value)} type="text" placeholder="Last Name*" className={`${inputStyle} ${errors.lastName ? 'border-red-500' : ''}`} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>
              <input type="text" placeholder="Business Name" className={inputStyle} />
              <div className="relative">
                <select className={`${inputStyle} appearance-none bg-white`}>
                  <option>United States (USA)</option>
                </select>
                <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px]" />
              </div>
              <div>
                <input value={houseNumberStreet} onChange={e => setHouseNumberStreet(e.target.value)} type="text" placeholder="House number and street name" className={`${inputStyle} ${errors.houseNumberStreet ? 'border-red-500' : ''}`} />
                {errors.houseNumberStreet && <p className="text-red-500 text-xs mt-1">{errors.houseNumberStreet}</p>}
              </div>
              <input value={apartment} onChange={e => setApartment(e.target.value)} type="text" placeholder="Apartment, suite, unit, etc. (optional)" className={inputStyle} />
              <div>
                <input value={city} onChange={e => setCity(e.target.value)} type="text" placeholder="City" className={`${inputStyle} ${errors.city ? 'border-red-500' : ''}`} />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>
              <div className="relative">
                <select className={`${inputStyle} appearance-none bg-white`}>
                  <option>Alabama</option>
                </select>
                <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[10px]" />
              </div>
              <div>
                <input value={postCode} onChange={e => setPostCode(e.target.value)} type="text" placeholder="Post Code*" className={`${inputStyle} ${errors.postCode ? 'border-red-500' : ''}`} />
                {errors.postCode && <p className="text-red-500 text-xs mt-1">{errors.postCode}</p>}
              </div>
              <div>
                <input value={phone} onChange={e => setPhone(e.target.value)} type="tel" placeholder="Phone" className={`${inputStyle} ${errors.phone ? 'border-red-500' : ''}`} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email Address" className={`${inputStyle} ${errors.email ? 'border-red-500' : ''}`} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              
              <div className="pt-4">
                <textarea 
                  placeholder="Notes about your order, e.g. special notes for delivery." 
                  rows="4" 
                  className={`${inputStyle} resize-none`}
                ></textarea>
              </div>
            </form>
          </motion.div>

          {/* Right: Order Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 space-y-6"
          >
            <div className="border border-gray-100 p-8">
              <div className="flex justify-between border-b border-gray-100 pb-4 text-[10px] font-black uppercase tracking-widest text-gray-900">
                <span>Product</span>
                <span>Subtotal</span>
              </div>
              {cart.length === 0 ? (
                <div className="py-6 text-[11px] text-gray-500">No items in your cart.</div>
              ) : (
                cart.map((item, idx) => (
                  <div key={item.id || idx} className="flex justify-between py-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      {item.img && <img src={item.img} alt={item.name} className="w-12 h-12 object-cover rounded" />}
                      <span className="text-[11px] text-gray-500">{item.name} × {item.quantity || 1}</span>
                    </div>
                    <span className="text-[11px] font-bold">${formatPrice((Number(item.price) || 0) * (Number(item.quantity) || 1))}</span>
                  </div>
                ))
              )}
              <div className="flex justify-between py-4 border-b border-gray-100">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Subtotal</span>
                <span className="text-[11px] font-bold">${formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between py-4 border-b border-gray-100">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Shipping</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Free shipping</span>
              </div>
              <div className="flex justify-between py-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Total</span>
                <span className="text-[11px] font-bold text-gray-900">${formatPrice(total)}</span>
              </div>
            </div>

            <div className="bg-gray-50 p-6 border-t-[3px] border-[#E65C00]">
              <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
                Sorry, it seems that there are no available payment methods. Please contact us if you require assistance or wish to make alternate arrangements.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-[9px] text-gray-400 leading-relaxed">
                Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our <span className="text-[#E65C00] cursor-pointer">privacy policy</span>.
              </p>
              <motion.button 
                whileHover={{ backgroundColor: '#cc5200' }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePlaceOrder}
                className="w-full bg-[#E65C00] text-white py-4 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg transition-colors"
              >
                Place Order
              </motion.button>
            </div>
          </motion.div>

        </div>
      </section>
      
    </div>
    
    
    
    
    <Footer/>
    
    
    
    
    </>
  );
};

export default CheckoutPage;
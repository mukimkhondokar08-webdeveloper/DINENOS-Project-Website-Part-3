import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPrint, FaDownload, FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { IoReceiptOutline } from 'react-icons/io5';

const OrderSlip = () => {
  const [orderDetails, setOrderDetails] = useState(null)
  const slipRef = useRef(null)



  useEffect(() => {
    try {
      const raw = localStorage.getItem('currentOrder')
      if (raw) {
        setOrderDetails(JSON.parse(raw))
        return
      }
    } catch (err) {
      // ignore
    }

    // fallback sample
    setOrderDetails({
      orderId: '#ORD-99281',
      date: new Date().toLocaleDateString(),
      status: 'Confirmed',
      items: [],
      subtotal: 0,
      shipping: 0,
      total: 0
    })
  }, [])

  if (!orderDetails) return null

  const totalItems = (orderDetails.items || []).reduce((sum, it) => sum + (Number(it.qty) || 0), 0)

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* --- HEADER ACTIONS --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">Order Slip</h1>
            <p className="text-gray-500 text-sm">Thank you for your order!</p>
          </div>
          <div className="flex gap-3">
            {/* <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-gray-700 shadow-sm"
            >
              <FaPrint /> Print Slip
            </motion.button> */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-[#E65C00] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-md"
            >
              <FaDownload /> Download PDF
            </motion.button>
          </div>
        </div>

        {/* --- MAIN SLIP CARD --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-xl overflow-hidden border border-gray-100"
          id="order-slip"
          ref={slipRef}
        >
          {/* Brand Header */}
            <div className="bg-black text-white p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
                ))}
              </div>
              <h2 className="text-2xl font-serif">Dinenos Restaurant</h2>
            </div>
            <div className="text-left md:text-right space-y-1">
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Order ID</p>
              <p className="text-lg font-bold text-[#E65C00]">{orderDetails.orderId}</p>
                <p className="text-[10px] text-gray-200">Items: {totalItems}</p>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Status & Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Shipping Address</h4>
                <div className="text-sm text-gray-700">
                  <p className="font-bold">{orderDetails.customerName || 'John Doe'}</p>
                  <p className="flex items-start gap-2 mt-1">
                    <FaMapMarkerAlt className="text-[#E65C00] mt-1 shrink-0" />
                    {orderDetails.address ? (
                      <span>{orderDetails.address}</span>
                    ) : (
                      <span>123 Culinary Ave, Suite 4<br />Birmingham, AL 35203</span>
                    )}
                  </p>
                  <p className="flex items-center gap-2 mt-2">
                    <FaPhoneAlt className="text-[#E65C00] shrink-0" size={12} />
                    {orderDetails.phone || '+1 (234) 567-890'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Payment Info</h4>
                <div className="text-sm text-gray-700">
                  <p className="font-bold">Cash On Delivery</p>
                  <p className="text-gray-500 mt-1">Order Date: {orderDetails.date}</p>
                  <p className="flex items-center gap-2 mt-2 text-green-600 font-bold">
                    <FaCheckCircle /> {orderDetails.status}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end justify-center">
                <div className="p-4 bg-gray-50 rounded-full">
                  <IoReceiptOutline size={40} className="text-[#E65C00]" />
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left mb-8">
                <thead>
                  <tr className="border-b border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-gray-900">
                    <th className="pb-4">Product Description</th>
                    <th className="pb-4 text-center">Qty</th>
                    <th className="pb-4 text-right">Price</th>
                    <th className="pb-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orderDetails.items.map((item, index) => (
                    <tr key={index} className="text-sm">
                      <td className="py-4 font-serif text-gray-800">
                        <div className="flex items-center gap-3">
                          {item.img && <img src={item.img} alt={item.name} className="w-12 h-12 object-cover rounded" />}
                          <span>{item.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-center text-gray-500">{item.qty}</td>
                      <td className="py-4 text-right text-gray-500">${Number(item.price).toFixed(2)}</td>
                      <td className="py-4 text-right font-bold text-gray-900">${(Number(item.price) * Number(item.qty)).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Section */}
            <div className="flex justify-end">
              <div className="w-full md:w-64 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-900">${orderDetails.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-green-600 font-bold">Free</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">Total Amount</span>
                  <span className="text-xl font-bold text-[#E65C00]">${orderDetails.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Decorative Bar */}
          <div className="h-2 w-full bg-[#E65C00]"></div>
        </motion.div>

        <p className="text-center text-gray-400 text-[10px] uppercase tracking-widest mt-8">
          This is a computer-generated slip. No signature required.
        </p>
      </div>
    </div>
  );
};

export default OrderSlip;
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import { HiOutlineChevronUpDown } from 'react-icons/hi2';

const ProductDetails = () => {
  const [activeTab, setActiveTab] = useState('Description');
  const [selectedImage, setSelectedImage] = useState("https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=1000&auto=format&fit=crop");
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);

  const images = [
    "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop"
  ];

  useEffect(() => {
    // fetch product data from API and populate UI
    const fetchProduct = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products/1');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        setProduct(data);
        if (data.images && data.images.length) setSelectedImage(data.images[0]);
      } catch (err) {
        // keep existing defaults on error
        console.error('Failed to fetch product:', err);
      }
    };

    fetchProduct();
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Banner Section */}
      <div className="relative bg-[#f5e6d3] py-16 text-center overflow-hidden">
        {/* Background Decorative Icons (Mockup) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <img src="https://www.transparenttextures.com/patterns/food.png" alt="pattern" className="w-full h-full" />
        </div>
        
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl font-black text-[#0a1d37] relative z-10"
        >
          MENU LIST VIEW
        </motion.h1>

        {/* Breadcrumb */}
        <div className="mt-8 inline-flex items-center bg-white px-6 py-2 rounded shadow-sm text-xs font-medium relative z-10">
          <span className="text-gray-400">HOME</span>
          <FaChevronRight className="mx-2 text-[8px] text-gray-400" />
          <span className="text-gray-400">MENU</span>
          <FaChevronRight className="mx-2 text-[8px] text-gray-400" />
          <span className="text-gray-400">MENU LIST VIEW</span>
          <FaChevronRight className="mx-2 text-[8px] text-gray-400" />
          <span className="text-red-700">DARIA SHEVTSOVA</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          {/* Left: Product Images */}
          <motion.div {...fadeIn} className="space-y-4">
            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={selectedImage} 
                  alt="Main Product" 
                  className="w-full h-[400px] object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSelectedImage(img)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-orange-500 scale-105' : 'border-transparent'}`}
                >
                  <img src={img} alt="thumb" className="w-full h-20 object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: Product Info */}
          <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-[#0a1d37]">{product ? product.title : 'Daria Shevtsova'}</h2>
            
            <div className="flex items-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-gray-900">${product ? product.price : '57.95'}</span>
              {product && product.price && product.discountPercentage ? (
                <span className="text-lg text-red-500 line-through font-medium">${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}</span>
              ) : (
                <span className="text-lg text-red-500 line-through font-medium">$61.00</span>
              )}
            </div>

            <p className="text-gray-500 text-sm leading-relaxed">
              Homemade pizza crust, pizza sauce, mozzarella cheese, olive oil, fresh basil, cherry 
              tomatoes, garlic, oregano, black pepper, sea salt, mushrooms, bell peppers, onions.
            </p>

            {/* Options */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-8">
                <span className="text-sm font-bold w-24">Select Option</span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="radio" name="drink" className="accent-red-600" /> Coca-Cola
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="radio" name="drink" defaultChecked className="accent-red-600" /> 7UP
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <span className="text-sm font-bold w-24">Size</span>
                <div className="flex gap-4">
                  {['Large', 'Medium', 'Small'].map((size) => (
                    <label key={size} className="flex items-center gap-2 text-xs cursor-pointer">
                      <input type="radio" name="size" defaultChecked={size === 'Medium'} className="accent-red-600" /> {size}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center border rounded overflow-hidden">
                <input 
                  type="number" 
                  value={quantity} 
                  min={1}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    setQuantity(Number.isNaN(v) ? 1 : Math.max(1, v));
                  }}
                  className="w-12 py-2 text-center text-sm outline-none"
                />
                <div className="flex flex-col border-l bg-gray-50">
                  <button className="px-1 text-[10px] hover:bg-gray-200" onClick={() => setQuantity(q => q + 1)}>+</button>
                  <button className="px-1 text-[10px] hover:bg-gray-200 border-t" onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}>-</button>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#f39c12] text-white px-8 py-2.5 rounded text-xs font-bold uppercase tracking-wider hover:bg-orange-600 transition-colors"
              >
                Add to Cart
              </motion.button>
            </div>

            {/* Meta */}
            <div className="pt-6 space-y-2 text-xs">
              <p><span className="font-bold w-24 inline-block">Categories:</span> <span className="text-gray-500">Shop, Chicken</span></p>
              <p><span className="font-bold w-24 inline-block">Tags:</span> <span className="text-gray-500">Food, Drinks</span></p>
              <p><span className="font-bold w-24 inline-block">SKU:</span> <span className="text-gray-500">product1_2_6</span></p>
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20">
          <div className="flex border-b border-gray-200 bg-[#fdf8f2]">
            {['Description', 'Specifications', 'Post a comment'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-xs font-bold uppercase transition-all ${
                  activeTab === tab ? 'bg-white text-red-700 border-t-2 border-red-700' : 'text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="p-8 border border-t-0 rounded-b-xl bg-[#fdfcfb]">
            <AnimatePresence mode="wait">
              {activeTab === 'Description' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-sm text-gray-500 leading-relaxed"
                >
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                  </p>
                  
                  <div className="space-y-3">
                    {[
                      "One popular belief, Lorem Ipsum is not simply random.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                      "To popular belief, Lorem Ipsum is not simply random.",
                      "Contrary to popular belief, Lorem Ipsum is not simply random.",
                      "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <FaCheckCircle className="text-orange-400" size={14} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
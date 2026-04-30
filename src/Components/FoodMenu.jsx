import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaRegStar, FaEye } from 'react-icons/fa';

const MenuPage = () => {
  const [activeTab, setActiveTab] = useState('ALL');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mealDbLoading, setMealDbLoading] = useState(false);
  const [mealDbError, setMealDbError] = useState(null);
  useEffect(() => {
    let mounted = true;
    const fetchDummy = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://dummyjson.com/products/search?q=food');
        if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
        const data = await res.json();
        if (!mounted) return;
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          category: (p.category || 'unknown').toUpperCase(),
          name: p.title || p.name,
          price: Number(p.price) || 0,
          oldPrice: Number(p.price) ? Number(p.price) + Math.ceil(Number(p.price) * 0.1) : 0,
          rating: Math.round(p.rating || 0),
          image: (p.thumbnail || (p.images && p.images[0])) || '',
          discount: '-5%'
        }));
        setMenuItems(mapped);
      } catch (err) {
        if (mounted) setError(err.message || 'Failed to load menu');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchDummy();
    return () => { mounted = false; };
  }, []);
  // Filter items based on active tab
  const filteredItems = activeTab === 'ALL'
    ? menuItems
    : menuItems.filter(item => item.category === activeTab);

  if (loading) return (<div className="min-h-screen flex items-center justify-center">Loading menu...</div>);
  if (error) return (<div className="min-h-screen flex items-center justify-center text-red-600">Error: {error}</div>);

  return (
    <div className="bg-white min-h-screen py-16 px-4">
      {/* --- HEADER --- */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-[#0f172a] uppercase tracking-wider mb-8">
          Delicious Menu
        </h1>

        {/* --- CATEGORY TABS --- */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 border-y border-gray-100 py-4 overflow-x-auto">
          {(() => {
            const cats = ['ALL', ...Array.from(new Set(menuItems.map(i => i.category)))];
            return cats.map((cat, idx) => (
              <React.Fragment key={cat}>
                <button
                  onClick={() => setActiveTab(cat)}
                  className={`text-xs md:text-sm font-bold tracking-widest transition-colors whitespace-nowrap ${
                    activeTab === cat ? 'text-[#b91c1c]' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  {cat}
                </button>
                {idx !== cats.length - 1 && (
                  <span className="text-[#b91c1c] hidden md:block">•</span>
                )}
              </React.Fragment>
            ));
          })()}
        </div>
      </div>

      {/* --- MENU GRID --- */}
      <div className="max-w-7xl mx-auto">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl overflow-hidden shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] border border-gray-50 group"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#b91c1c] text-white text-[10px] font-bold px-2 py-1 rounded">
                    {item.discount}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Rating */}
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      i < item.rating 
                        ? <FaStar key={i} className="text-[#f3a833] text-sm" />
                        : <FaRegStar key={i} className="text-gray-300 text-sm" />
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-[#b91c1c] font-black text-lg">${item.price.toFixed(2)}</span>
                    <span className="text-gray-400 line-through text-sm">${item.oldPrice.toFixed(2)}</span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 border border-gray-200 py-2 rounded uppercase text-[10px] font-bold tracking-wider hover:bg-black hover:text-white transition-colors">
                      Add to Cart
                    </button>
                    <button className="flex-1 border border-gray-200 py-2 rounded uppercase text-[10px] font-bold tracking-wider hover:bg-black hover:text-white transition-colors">
                      Product Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- VIEW ALL BUTTON --- */}
        <div className="flex flex-col items-center mt-16">
          <div className="flex gap-4">
            <button className="bg-[#f3a833] hover:bg-[#e29622] text-white px-8 py-3 rounded font-bold uppercase text-xs flex items-center gap-2 transition-all shadow-lg active:scale-95">
              <FaEye />
              View All Menu
            </button>
            <button
              onClick={async () => {
                setMealDbError(null);
                try {
                  setMealDbLoading(true);
                  const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
                  if (!res.ok) throw new Error(`TheMealDB fetch failed: ${res.status}`);
                  const data = await res.json();
                  const mapped = (data.categories || []).map(c => ({
                    id: `m-${c.idCategory}`,
                    category: (c.strCategory || 'MEAL').toUpperCase(),
                    name: c.strCategory,
                    price: 0,
                    oldPrice: 0,
                    rating: 0,
                    image: c.strCategoryThumb || '',
                    discount: ''
                  }));
                  setMenuItems(mapped);
                } catch (err) {
                  setMealDbError(err.message || 'Failed to load TheMealDB categories');
                } finally {
                  setMealDbLoading(false);
                }
              }}
              className="bg-white border border-gray-200 px-4 py-3 rounded font-bold uppercase text-xs hover:bg-gray-50"
            >
              Load MealDB
            </button>
          </div>
          {mealDbLoading && <div className="text-sm text-gray-600 mt-3">Loading categories from TheMealDB...</div>}
          {mealDbError && <div className="text-sm text-red-600 mt-3">{mealDbError}</div>}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
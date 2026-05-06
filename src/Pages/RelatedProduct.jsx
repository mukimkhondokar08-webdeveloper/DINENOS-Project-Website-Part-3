import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { HiOutlineShoppingBag } from 'react-icons/hi';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { useNavigate } from 'react-router-dom';

const RelatedProducts = () => {
  const navigate = useNavigate();
  const products = [
    {
      id: 1,
      name: "Chicha Morada",
      price: 33.00,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500"
    },
    {
      id: 2,
      name: "Tommy's Margarita",
      price: 30.00,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500"
    },
    {
      id: 3,
      name: "Beef Steak",
      price: 45.00,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=500"
    },
    {
      id: 4,
      name: "Cheese Burger",
      price: 25.00,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=500"
    }
  ];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto bg-white">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900">Related products</h2>
      </div>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 }
        }}
        className="pb-16"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden mb-4 w-full aspect-square">
                <img 
                onClick={() => navigate(`/product/${product.id}`, { state: { product } })}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Hover Add to Cart Overlay */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 10 }}
                  className="absolute inset-0 bg-black/20 flex items-end justify-center pb-6 transition-opacity"
                >
                  <button className="bg-[#E65C00] text-white flex items-center gap-2 px-6 py-2 text-[10px] font-black uppercase tracking-widest shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <HiOutlineShoppingBag size={14} />
                    Add to Cart
                  </button>
                </motion.div>
              </div>

              {/* Product Info */}
              <h3 className="text-sm font-bold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-[#E65C00] font-bold text-xs">${product.price.toFixed(2)}</p>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #E65C00 !important;
        }
      `}</style>
    </section>
  );
};

export default RelatedProducts;
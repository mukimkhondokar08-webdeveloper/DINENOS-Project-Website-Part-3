import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const chefsData = [
  {
    id: 1,
    name: "ALICE CAPSEY",
    role: "MANAGER",
    image: "https://i.ibb.co/XF3qPZc/chef1.png", // Replace with your image URL
  },
  {
    id: 2,
    name: "DANNI WYATT",
    role: "FOUNDER",
    image: "https://i.ibb.co/DkqmGkH/chef2.png", // Replace with your image URL
  },
  {
    id: 3,
    name: "JOE ROOT",
    role: "FINANCE MANAGER",
    image: "https://i.ibb.co/M9D8H5K/chef3.png", // Replace with your image URL
  },
  {
    id: 4,
    name: "HERRY BROOK",
    role: "COOK",
    image: "https://i.ibb.co/3WqP7h1/chef4.png", // Replace with your image URL
  },
  // Adding extra chefs for slider demonstrations
  {
    id: 5,
    name: "SARAH TAYLOR",
    role: "EXECUTIVE CHEF",
    image: "https://i.ibb.co/XF3qPZc/chef1.png", // Reuse image for example
  },
];

const SocialOverlay = () => (
  <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#d1612b] p-3 flex flex-col gap-4 text-white z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
    <a href="#" className="hover:opacity-80"><FaFacebookF size={16} /></a>
    <a href="#" className="hover:opacity-80"><FaTwitter size={16} /></a>
    <a href="#" className="hover:opacity-80"><FaInstagram size={16} /></a>
    <a href="#" className="hover:opacity-80"><FaLinkedinIn size={16} /></a>
  </div>
);

const ChefCard = ({ chef }) => (
  <div className="flex flex-col items-center lg:items-start group">
    {/* Image Container with Social Overlay */}
    <div className="relative overflow-hidden w-full aspect-[3/4] bg-[#e5e7eb] mb-5">
      <img
        src={chef.image}
        alt={chef.name}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <SocialOverlay />
    </div>

    {/* Text Details */}
    <div className="text-center lg:text-left">
      <h3 className="text-xl font-serif text-gray-900 tracking-wide">{chef.name}</h3>
      <p className="text-sm font-bold text-[#d1612b] tracking-widest mt-1 uppercase">
        {chef.role}
      </p>
    </div>
  </div>
);

const ChefsSection = () => {
  return (
    <section className="bg-white py-20 px-5 md:px-10 lg:px-20">
      <div className="max-w-[1500px] mx-auto">
        
        {/* --- HEADER SECTION --- */}
        <div className="mb-16">
          {/* Decorative dots icon */}
          <div className="flex gap-1 mb-5">
            <div className="w-2.5 h-2.5 rotate-45 bg-[#d1612b]"></div>
            <div className="w-2.5 h-2.5 rotate-45 bg-[#d1612b]"></div>
            <div className="w-2.5 h-2.5 rotate-45 bg-[#d1612b]"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight tracking-tight mb-5">
            OUR POPULAR CHEFS
          </h2>
          <p className="text-gray-600 text-base max-w-xl leading-relaxed">
            A restaurant is a business that prepares and serves food and drinks to customers.
            Meals are generally served.
          </p>
        </div>

        {/* --- CHEFS SLIDER --- */}
        {/* Swiper JS configuration makes it highly responsive */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1} // Mobile default
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            // when window width is >= 640px (Tablet/Large Phone)
            640: {
              slidesPerView: 2,
            },
            // when window width is >= 1024px (Laptop)
            1024: {
              slidesPerView: 3,
            },
            // when window width is >= 1280px (Large Desktop - match original image)
            1280: {
              slidesPerView: 4,
            },
          }}
          className="chefSwiper"
        >
          {chefsData.map((chef) => (
            <SwiperSlide key={chef.id} className="pb-16 pt-2"> {/* Added padding for swiper pagination */}
              <ChefCard chef={chef} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ChefsSection;
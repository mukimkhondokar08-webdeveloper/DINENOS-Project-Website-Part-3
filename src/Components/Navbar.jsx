import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaLocationDot, FaEnvelope, FaPhone, FaAngleDown, FaRegUser } from "react-icons/fa6";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { TfiLayoutGrid2 } from "react-icons/tfi";
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);

    const navLinks = [
        { name: 'HOME', href: '#', dropdown: ['Home 1', 'Home 2'] },
        { name: 'PAGES', href: '#', dropdown: ['ABOUT', 'OUR CHEF', 'MEET THE CHEF', 'RESERVATION', 'CONTACT'] },
        { name: 'MENUS', href: '#', dropdown: ['MAIN DISHES', 'REGULAR FOOD'] },
        { name: 'SHOP', href: '#', dropdown: ['CART','SHOP','MY ACCOUNT'] }, 
        { name: 'BLOG', href: '#', dropdown: ['Blog 1', 'Blog 2'] },
    ];

    return (
        <nav className="w-full font-sans">
            {/* TOP BAR - ORANGE */}
            <div className="bg-[#cc5500] text-white py-2 px-4 md:px-12 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold tracking-wider">
                <div className="flex items-center gap-2">
                    <FaLocationDot className="text-white" />
                    <span>SILK ST, BARBICAN, LONDON EC2Y 8DS, UK</span>
                </div>
                <div className="flex items-center gap-6 mt-2 md:mt-0">
                    <div className="flex items-center gap-2">
                        <FaEnvelope />
                        <span>INFO@WEBMAIL.COM</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaPhone />
                        <span>+990 887-456-23</span>
                    </div>
                </div>
            </div>

            {/* MAIN NAVBAR */}
            <div className="bg-[#f8f8f8] border-b border-gray-200 relative">
                <div className="max-w-7xl mx-auto px-4 h-24 flex justify-between items-center">
                    
                    {/* Desktop Menu - Left */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <div 
                                key={link.name}
                                className="relative group py-8"
                                onMouseEnter={() => setActiveDropdown(link.name)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                {link.name === 'SHOP' ? (
                                    <NavLink
                                        to="/shop"
                                        className={({ isActive }) => `flex items-center gap-3 text-[13px] font-bold transition-colors ${isActive ? 'text-[#cc5500]' : 'text-gray-800 hover:text-[#cc5500]'}`}
                                    >
                                        {link.name} <FaAngleDown className={`text-[10px] transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                                    </NavLink>
                                ) : (
                                    <button className="flex items-center gap-5 text-[13px] font-bold text-gray-800 hover:text-[#cc5500] transition-colors">
                                        {link.name} <FaAngleDown className={`text-[10px] transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                                    </button>
                                )}

                                {/* Dropdown Menu */}
                                <AnimatePresence>
                                    {activeDropdown === link.name && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 15 }}
                                            className="absolute top-full left-0 w-48 bg-[#111111] text-white z-50 shadow-xl"
                                        >
                                            {/* Top Orange Triangle Decor */}
                                            <div className="absolute -top-1 left-6 w-3 h-3 bg-[#cc5500] rotate-45"></div>
                                            
                                            <div className="flex flex-col py-2">
                                                {link.dropdown.map((item) => (
                                                    item.toUpperCase() === 'ABOUT' ? (
                                                        <Link
                                                            key={item}
                                                            to="/about"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'RESERVATION' ? (
                                                        <Link
                                                            key={item}
                                                            to="/reservation"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'CONTACT' ? (
                                                        <Link
                                                            key={item}
                                                            to="/contact"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'OUR CHEF' ? (
                                                        <Link
                                                            key={item}
                                                            to="/cheaf"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'MAIN DISHES' ? (
                                                        <Link
                                                            key={item}
                                                            to="/main-dish"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'REGULAR FOOD' ? (
                                                        <Link
                                                            key={item}
                                                            to="/regular-food"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </Link>
                                                    ) : item.toUpperCase() === 'CART' ? (
                                                        <NavLink
                                                            key={item}
                                                            to="/cart"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </NavLink>
                                                    ) : item.toUpperCase() === 'SHOP' ? (
                                                        <NavLink
                                                            key={item}
                                                            to="/shop"
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </NavLink>
                                                    ) : (
                                                        <a 
                                                            key={item} 
                                                            href="#" 
                                                            className="block px-6 py-3 text-[11px] font-bold border-b border-gray-800 hover:text-[#cc5500] transition-colors last:border-0"
                                                        >
                                                            {item}
                                                        </a>
                                                    )
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Logo - Center */}
                    <a href='/' className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <div className="w-16 h-[1px] bg-black mb-1"></div>
                        <h1 className="text-2xl font-serif tracking-[4px] font-bold text-gray-900 leading-none">DINENOS</h1>
                        <p className="text-[8px] font-bold tracking-[2px] mt-1 text-gray-600">— FAST FOOD & RESTRA —</p>
                        <div className="w-16 h-[1px] bg-black mt-1"></div>
                    </a>

                    {/* Right Side Tools */}
                    <div className="flex items-center gap-6">
                        <NavLink to="/reservation" className="hidden md:inline-block bg-white text-gray-800 text-[11px] font-bold px-6 py-3 border border-gray-100 shadow-sm hover:bg-[#cc5500] hover:text-white transition-all">
                            FIND A TABLE
                        </NavLink>
                        <div className="flex items-center gap-4 text-gray-800">
                            <FaRegUser className="cursor-pointer hover:text-[#cc5500]" size={18} />                       
                            
                            {/* Mobile Toggle */}
                            <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                {isMobileMenuOpen ? <HiOutlineX size={24}/> : <HiOutlineMenuAlt3 size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Drawer */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="lg:hidden bg-white border-t overflow-hidden"
                        >
                            <div className="flex flex-col p-4">
                                {navLinks.map((link) => (
                                    <div key={link.name} className="py-2 border-b border-gray-100">
                                        <div
                                            className="flex justify-center items-center font-bold text-sm text-gray-800 py-2 cursor-pointer"
                                            onClick={() => setMobileOpenDropdown(mobileOpenDropdown === link.name ? null : link.name)}
                                        >
                                            <span>{link.name}</span>
                                            <FaAngleDown className={`transition-transform ${mobileOpenDropdown === link.name ? 'rotate-180' : ''}`} />
                                        </div>

                                        <AnimatePresence>
                                            {mobileOpenDropdown === link.name && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden "
                                                >
                                                    <div className="flex flex-col text-center">
                                                        {link.dropdown.map((item) => (
                                                            item.toUpperCase() === 'ABOUT' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/about"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'RESERVATION' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/reservation"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'CONTACT' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/contact"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'OUR CHEF' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/cheaf"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'MAIN DISHES' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/main-dish"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'REGULAR FOOD' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/regular-food"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'CART' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/cart"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : item.toUpperCase() === 'SHOP' ? (
                                                                <NavLink
                                                                    key={item}
                                                                    to="/shop"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </NavLink>
                                                            ) : (
                                                                <a
                                                                    key={item}
                                                                    href="#"
                                                                    className="block px-6 py-3 text-[11px] font-bold border-b border-gray-100 hover:text-[#cc5500] transition-colors last:border-0"
                                                                >
                                                                    {item}
                                                                </a>
                                                            )
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}

                                <NavLink to="/reservation" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 block w-full bg-[#cc5500] text-white py-3 font-bold text-sm text-center">
                                    FIND A TABLE
                                </NavLink>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
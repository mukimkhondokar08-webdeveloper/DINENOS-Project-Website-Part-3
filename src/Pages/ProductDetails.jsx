import React, { useState } from 'react';
import { motion } from 'framer-motion';
              import { FaStar, FaPlus, FaMinus, FaSearchPlus } from 'react-icons/fa';
              import { HiOutlineShoppingBag } from 'react-icons/hi';
              import { useParams, useLocation, useNavigate } from 'react-router-dom';
              import Footer from '../Components/Footer';
              import Navbar from '../Components/Navbar';
              import { ToastContainer, toast } from 'react-toastify';
              import 'react-toastify/dist/ReactToastify.css';
              import RelatedProduct from './RelatedProduct';

              const ProductDetails = () => {
                const [quantity, setQuantity] = useState(1);
                const [activeTab, setActiveTab] = useState('description');

                const products = [
                  { id: 1, name: "Bacon's Burger", price: 25.0, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800', description: "A juicy bacon burger with special sauce." },
                  { id: 2, name: 'Chicken Roast', price: 35.0, img: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=800', description: 'Slow roasted chicken with herbs.' },
                  { id: 3, name: 'Crispy Stir Chicken', price: 45.0, img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800', description: 'Crispy stir fried chicken with spices.' },
                  { id: 4, name: 'Fresh Cashew Salad', price: 15.0, img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800', description: 'Light cashew salad with greens.' },
                  { id: 5, name: 'Sticky Rice Sushi', price: 55.0, img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800', description: 'Delicate sushi with sticky rice.' },
                  { id: 6, name: 'Prawn Red Noodle', price: 32.0, img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800', description: 'Spicy prawn red noodle bowl.' },
                ];

                const { id } = useParams();
                const location = useLocation();
                const navigate = useNavigate();

                const stateProduct = location?.state && location.state.product ? location.state.product : null;
                const product = stateProduct || (id ? products.find((p) => p.id === parseInt(id, 10)) : null);

                if (!product) {
                  return (
                    <>
                      <Navbar />
                      <div className="py-20 max-w-4xl mx-auto text-center">Product not found.</div>
                      <Footer />
                    </>
                  );
                }

                const priceNumber = typeof product.price === 'number'
                  ? product.price
                  : parseFloat(String(product.price).replace(/[^0-9.-]+/g, '')) || 0;

                const addToCart = () => {
                  try {
                    const raw = localStorage.getItem('cart') || '[]';
                    let parsed;
                    try { parsed = JSON.parse(raw); } catch (e) { parsed = []; }
                    const cart = Array.isArray(parsed) ? parsed : [];

                    const existing = cart.find((c) => c.id === product.id);
                    if (existing) {
                      existing.quantity = (existing.quantity || 1) + quantity;
                    } else {
                      cart.push({ id: product.id, name: product.name, price: priceNumber, img: product.img, quantity });
                    }

                    localStorage.setItem('cart', JSON.stringify(cart));
                    try { window.dispatchEvent(new Event('cart_updated')); } catch (e) {}
                    toast.success('Added to cart');
                    navigate('/cart');
                  } catch (err) {
                    console.error(err);
                    toast.error('Could not add to cart');
                  }
                };

                return (
                  <>
                    <Navbar />

                    <ToastContainer />

                    <div className="w-full bg-white font-sans overflow-hidden">
                      <section className="relative h-[300px] md:h-[400px] flex flex-col items-center justify-center text-white text-center">
                        <div
                          className="absolute inset-0 bg-cover bg-center z-0"
                          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000')` }}
                        >
                          <div className="absolute inset-0 bg-black/70"></div>
                        </div>

                        <div className="relative z-10">
                          <div className="flex justify-center gap-1 mb-2">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="w-1.5 h-1.5 rotate-45 bg-[#E65C00]"></div>
                            ))}
                          </div>
                          <p className="text-lg md:text-xl font-serif">Menu Details</p>
                          <h1 className="text-5xl md:text-7xl font-serif mt-2">Dinenos Menus</h1>
                        </div>
                      </section>

                      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                          <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative group"
                          >
                            <img src={product.img} alt={product.name} className="w-full h-auto object-cover rounded-sm shadow-lg" />
                            <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                              <FaSearchPlus className="text-gray-600" />
                            </div>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex text-[#FFB800] text-xs">{[...Array(5)].map((_, i) => <FaStar key={i} />)}</div>
                              <span className="text-gray-400 text-[10px] uppercase tracking-widest">(Customer Review)</span>
                            </div>

                            <h2 className="text-[#E65C00] font-bold text-xl mb-2">${priceNumber.toFixed(2)}</h2>
                            <h1 className="text-4xl font-serif text-gray-900 mb-6">{product.name}</h1>

                            <p className="text-gray-500 text-sm leading-relaxed mb-8">{product.description}</p>

                            <div className="flex items-center gap-4 mb-10">
                              <div className="flex border border-gray-200">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-gray-50 transition-colors">
                                  <FaMinus className="text-[10px]" />
                                </button>
                                <span className="px-6 py-2 border-x border-gray-200 font-bold text-sm flex items-center">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-gray-50 transition-colors">
                                  <FaPlus className="text-[10px]" />
                                </button>
                              </div>

                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[#E65C00] text-white flex items-center gap-2 px-8 py-3 text-[10px] font-black uppercase tracking-widest shadow-md"
                                onClick={addToCart}
                              >
                                <HiOutlineShoppingBag size={16} />
                                Add to Cart
                              </motion.button>
                            </div>

                            <div className="border-t border-gray-100 pt-6">
                              <p className="text-xs mb-4">
                                <span className="font-bold uppercase tracking-widest text-gray-900">Category:</span>
                                <span className="text-gray-500 ml-2">Dinner</span>
                              </p>

                              <h3 className="font-serif text-xl mb-4">Ingredients Of Dinner:</h3>
                              <div className="grid grid-cols-2 gap-y-2 text-[11px] text-gray-500 leading-relaxed uppercase tracking-tighter">
                                <p>450g All purpose flour</p>
                                <p>1 tablespoon refined oil</p>
                                <p>2 large onion</p>
                                <p>1 inch ginger</p>
                                <p>300g chopped chicken</p>
                                <p>3 green chili</p>
                                <p>Salt as required</p>
                                <p>2 teaspoon soy sauce</p>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        <div className="mt-20 border-t border-gray-100 pt-10">
                          <div className="flex gap-10 mb-8 border-b border-gray-100">
                            <button onClick={() => setActiveTab('description')} className={`pb-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'description' ? 'text-[#E65C00] border-b-2 border-[#E65C00]' : 'text-gray-400'}`}>
                              Description
                            </button>
                            <button onClick={() => setActiveTab('reviews')} className={`pb-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'reviews' ? 'text-[#E65C00] border-b-2 border-[#E65C00]' : 'text-gray-400'}`}>
                              Reviews (1)
                            </button>
                          </div>

                          <div className="flex flex-col md:flex-row gap-10 items-start">
                            <div className="flex-1 text-sm text-gray-500 leading-7 space-y-6">
                              <p>
                                Now, take a deep mixing bowl and add refined oil followed by all-purpose flour and salt. Mix well with enough water and
                                knead the mixture into a smooth dough. Knead well and ensure that no lumps are formed. Take another mixing bowl and add
                                chicken followed by chopped vegetables, mix well and combine everything together. Then, add soy sauce to the chicken mix
                                and stir well. Now take the prepared dough and roll out small balls out of it.
                              </p>
                              <p>
                                Using a rolling pin, flatten the balls in a square shape and add the chicken and veggies stuffing at the center. Bring the edges
                                close and secure them to make a momo. Repeat this process with the remaining balls.
                              </p>
                            </div>

                            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full md:w-[300px] grid grid-cols-2 gap-4">
                              <img src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300" className="w-full h-24 object-cover rounded shadow-sm" alt="step 1" />
                              <img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=300" className="w-full h-24 object-cover rounded shadow-sm" alt="step 2" />
                              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=300" className="w-full h-24 object-cover rounded shadow-sm col-span-2" alt="step 3" />
                            </motion.div>
                          </div>
                        </div>
                      </section>
                    </div>
                    <RelatedProduct />
                    <Footer />
     
                  </>
                );
              };

              export default ProductDetails;
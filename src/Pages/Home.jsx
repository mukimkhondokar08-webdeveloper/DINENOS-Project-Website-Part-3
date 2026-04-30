import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import FoodCategory from '../Components/FoodCategory'
import FoodMenu from '../Components/FoodMenu'
import SpecialOffer from '../Components/SpecialOffer'
import SpecialChefs from '../Components/SpecialChefs'
import Reviews from '../Components/Reviews'
import Blog from '../Components/Blog'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
    
    <Navbar/>
    <Banner/>
    <FoodCategory/>    
    <FoodMenu/>
    <SpecialOffer/>
    <SpecialChefs/>
    <Reviews/>
    <Blog/>
    <Footer/>
    </>
  )
}

export default Home
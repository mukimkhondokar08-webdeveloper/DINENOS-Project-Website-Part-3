import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import WelcomePage from '../Components/WelcomePage'
import FoodMenu from '../Components/FoodMenu'
import SpecialChefs from '../Components/SpecialChefs'
import Blog from '../Components/Blog'
import Footer from '../Components/Footer'
import OurStory from '../Components/OurStory'
import Reservision from '../Components/Reservision'

const Home = () => {
  return (
    <>
    
    <Navbar/>
    <Banner/>
    <WelcomePage/>   
    <FoodMenu/>
    <OurStory/>
    <Reservision/>
    <SpecialChefs/>
    <Blog/>
    <Footer/>
    </>
  )
}

export default Home
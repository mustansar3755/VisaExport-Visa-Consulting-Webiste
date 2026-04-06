import React from 'react'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import Navbar from '../components/Navbar'
import StatsSection from '../components/StatsSection'
import Destinations from '../components/Destinations'
import HowItWorks from '../components/HowItWorks'
import WhyChooseUs from '../components/WhyChooseUs'
import Footer from '../components/Footer'

export const Home = () => {
  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <ServicesSection/>
        <WhyChooseUs/>
        <StatsSection/>
        <HowItWorks/>
        <Destinations/>
        <Footer/>
    </div>
  )
}

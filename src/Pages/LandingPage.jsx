import React from 'react'
import HeroSection from '../Components/HeroSection'
import Header from '../Components/Header'
import Features from '../Components/Features'
import Footer from '../Components/Footer'
import Testimonials from '../Components/Testimonials'

const LandingPage = () => {
  return (
    <div>
        <section>
            <Header />
        </section>
        
        <section>
            <HeroSection />
        </section>

        <section>
            <Features />
        </section>

        <section>
            <Testimonials />
        </section>

        <section>
            <Footer />
        </section>
    </div>
  )
}

export default LandingPage
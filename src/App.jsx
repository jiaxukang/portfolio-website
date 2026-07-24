import React from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/header/Header'
import Nav from './components/nav/Nav'
import About from './components/about/About'
import Experience from './components/experience/Experience'
//import Testimonials from './components/testimonials/Testimonials'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import Portfolio from './components/portfolio/Portfolio'
import Service from './components/service/Service'
const App = () => {
  return (
    <MotionConfig reducedMotion="user">
        <Header />
        <Nav />
        <About />
        <Experience />
        <Service />
        <Portfolio />
        <Contact />
        <Footer />
    </MotionConfig>
  )
}

export default App
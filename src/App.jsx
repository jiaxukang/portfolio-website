import React from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/header/Header'
import Nav from './components/nav/Nav'
import About from './components/about/About'
import WorkExperience from './components/experience/WorkExperience'
import Portfolio from './components/portfolio/Portfolio'
import Experience from './components/experience/Experience'
import Education from './components/education/Education'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
const App = () => {
  return (
    <MotionConfig reducedMotion="user">
        <Header />
        <Nav />
        <About />
        <WorkExperience />
        <Portfolio />
        <Experience />
        <Education />
        <Contact />
        <Footer />
    </MotionConfig>
  )
}

export default App

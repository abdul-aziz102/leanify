import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'

import Banner from './components/Banner';
import Home from './pages/Home';
import Footer from './components/Footer';
import AboutUs from './pages/Aboutus';
import Cards from './components/Grid';
import Contactus from './pages/Contactus';
import Envol from './pages/Envol';
import Courses from './pages/Courses';

const App = () => {
  return (
    <div className='mt-10'>
      <Router>
      <Navbar />
     
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<AboutUs />} />
         <Route path="/courses" element={<Courses />} />
         <Route path="/contact" element={<Contactus/>} />
         <Route path="/enroll" element={<Envol />} />
      </Routes>
      <Footer />
      </Router>
    </div>
  )
}

export default App
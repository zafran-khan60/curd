import React from 'react'
import Navbar from '../pages/Navbar'
import MultiFilters from '../All_data/MultiFilters'
import Footer from '../pages/Footer.jsx'
import { motion } from 'motion/react';


const Menu = () => {
  return (
    <>
      <Navbar />
      <div className='pt-20'>
        <section className="bg-[#0A0A0A] py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl mb-4 text-white"
            >
              Our <span className="italic" style={{ color: '#D4AF37' }}>Menu</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#9CA3AF] text-lg max-w-2xl mx-auto"
            >
              A curated selection of culinary masterpieces crafted by our award-winning chefs
            </motion.p>
          </div>
        </section>
        <MultiFilters />
      </div>
      <Footer />
    </>
  )
}

export default Menu

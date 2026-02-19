import React from 'react'
import Navbar from '../pages/Navbar'
import { motion } from 'motion/react';
import { Award, Users, Clock, Heart } from 'lucide-react';
import ourstoryimage from '../assets/ourstory-image.jfif'
import Footer from '../pages/Footer';


const About = () => {


  const values = [
    { icon: Award, title: 'Excellence', description: 'Uncompromising quality in every dish' },
    { icon: Users, title: 'Community', description: 'Building lasting relationships' },
    { icon: Clock, title: 'Heritage', description: '10+ years of culinary innovation' },
    { icon: Heart, title: 'Passion', description: 'Love for the art of fine dining' },
  ];


  return (
    <>
      <Navbar />
      <div className="pt-20 min-h-screen bg-white">
        <section className="bg-[#0A0A0A] py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl mb-4 text-white"
            >
              Our <span className="italic" style={{ color: '#D4AF37' }}>Story</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#9CA3AF] text-lg max-w-2xl mx-auto"
            >
              A journey of culinary excellence and passion
            </motion.p>
          </div>
        </section>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl mb-6 text-[#0A0A0A]">
                  Where <span className="italic" style={{ color: '#D4AF37' }}>Tradition</span> Meets Innovation
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                  Founded in 2015 by Chef Alexandre Dubois, MAZBAN has redefined the fine dining experience. Our name, meaning "host" in Persian, reflects our commitment to exceptional hospitality.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  We combine classical French techniques with global flavors, creating dishes that tell stories and evoke emotions. Every ingredient is carefully sourced from sustainable producers who share our values.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our kitchen is a sanctuary of creativity where tradition and innovation dance together, resulting in experiences that transcend mere dining.
                </p>
              </div>
              <div className="relative">
                <img
                  src={ourstoryimage}
                  alt="Our Chef"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-[#0A0A0A]">
                Our <span className="italic" style={{ color: '#D4AF37' }}>Values</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <value.icon className="w-12 h-12 mx-auto mb-4" style={{ color: '#D4AF37' }} />
                  <h3 className="text-xl mb-2 text-[#0A0A0A]">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

export default About

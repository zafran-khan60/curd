import React from 'react'
import events4 from '../assets/events-images/events (9).jfif'
import { Users, Calendar, Utensils, Music } from 'lucide-react';
import shadeHallPackages from '../All_data/shadeHallPackagesshadeHallPackages';
import Footer from '../pages/Footer'
import { useState } from 'react';
import Navbar from '../pages/Navbar'
import { motion } from 'motion/react';


const ShadeHall = () => {


   const [packages, setPackages] = useState(shadeHallPackages);


  const features = [
    { icon: Users, label: 'Capacity', value: '200 Guests' },
    { icon: Calendar, label: 'Availability', value: 'Year Round' },
    { icon: Utensils, label: 'Catering', value: 'Full Service' },
    { icon: Music, label: 'Entertainment', value: 'A/V Equipment' },
  ];

  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <>
      <Navbar />
      <div className="pt-20 min-h-screen bg-white">
        <section className="relative h-[60vh]">
          <img
            src={events4}
            alt="Shade Hall"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-6xl mb-4 text-white"
              >
                The <span className="italic" style={{ color: '#D4AF37' }}>Shade Hall</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white text-lg"
              >
                Elegance meets sophistication in our premier event venue
              </motion.p>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-20">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <feature.icon className="w-12 h-12 mx-auto mb-4" style={{ color: '#D4AF37' }} />
                  <h3 className="text-lg mb-2 text-[#0A0A0A]">{feature.label}</h3>
                  <p className="text-gray-600">{feature.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-[#0A0A0A]">
                Our <span className="italic" style={{ color: '#D4AF37' }}>Packages</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {packages.map((pkg, index) => (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-2 border-gray-200 hover:border-[#D4AF37] p-8 transition-all duration-300"
                >
                  <h3 className="text-2xl mb-2 text-[#0A0A0A]">{pkg.name}</h3>
                  <div className="text-4xl mb-4" style={{ color: '#D4AF37' }}>
                    ${pkg.price.toLocaleString()}
                  </div>
                  <div className="text-gray-600 mb-6">{pkg.guests} Guests</div>
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="text-[#D4AF37] mr-2">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto bg-[#0A0A0A] p-10">
              <h2 className="text-3xl mb-8 text-center text-white">
                Book <span className="italic" style={{ color: '#D4AF37' }}>The Shade Hall</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2 tracking-wider text-sm">NAME</label>
                    <input
                      type="text"
                      // required
                      // value={formData.customerName}
                      // onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white mb-2 tracking-wider text-sm">EMAIL</label>
                    <input
                      type="email"
                      // required
                      // value={formData.customerEmail}
                      // onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-white mb-2 tracking-wider text-sm">PHONE</label>
                    <input
                      type="tel"
                      // required
                      // value={formData.customerPhone}
                      // onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white mb-2 tracking-wider text-sm">DATE</label>
                    <input
                      type="date"
                      // required
                      // value={formData.date}
                      // onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white mb-2 tracking-wider text-sm">GUESTS</label>
                    <input
                      type="number"
                      // required
                      // value={formData.guests}
                      // onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white mb-2 tracking-wider text-sm">MESSAGE</label>
                  <textarea
                    // rows={4}
                    // value={formData.message}
                    // onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your event..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#B8860B] transition-all duration-300 tracking-wider"
                >
                  SEND BOOKING REQUEST
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
      <Footer />

    </>
  )
}

export default ShadeHall

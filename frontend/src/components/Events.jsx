import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { menuItems } from '../All_data/menuItems'
import Navbar from '../pages/Navbar'
import Footer from '../pages/Footer'

const Events = () => {
  const [events, setEvents] = useState(menuItems)

  function handleSubmit(e) {
    e.preventDefault()
    console.log("Inquiry submitted")
  }

  return (
    <>
      <Navbar />

      <div className="pt-20 min-h-screen bg-white">
        
        
        <section className="bg-[#0A0A0A] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl mb-4 text-white"
            >
              <span className="italic" style={{ color: '#D4AF37' }}>
                Events
              </span> & Catering
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#9CA3AF] text-lg max-w-2xl mx-auto"
            >
              Create unforgettable moments with our bespoke event services
            </motion.p>
          </div>
        </section>

     
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-20">

              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden h-96"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-8">
                    
                   
                    <h3 className="text-3xl mb-3 text-white">
                      {event.title}
                    </h3>

                 
                    <p className="text-white/90">
                      {event.description}
                    </p>

                  </div>
                </motion.div>
              ))}

            </div>

            
            <div className="max-w-3xl mx-auto bg-[#0A0A0A] p-10">
              <h2 className="text-3xl mb-8 text-center text-white">
                Request{" "}
                <span className="italic" style={{ color: '#D4AF37' }}>
                  Event Inquiry
                </span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2 text-sm">
                      NAME
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 text-sm">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-white mb-2 text-sm">
                      PHONE
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 text-sm">
                      DATE
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 text-sm">
                      GUESTS
                    </label>
                    <input
                      type="number"
                      required
                      className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-transparent border-2 border-[#1F2937] text-white focus:border-[#D4AF37] focus:outline-none resize-none"
                    placeholder="Tell us about your event..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#B8860B] transition-all duration-300"
                >
                  SEND INQUIRY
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

export default Events

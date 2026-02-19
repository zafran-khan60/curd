import React from "react";
import { useState } from "react";
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";



const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

  };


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
              <span className="italic" style={{ color: '#D4AF37' }}>Contact</span> Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#9CA3AF] text-lg"
            >
              We'd love to hear from you
            </motion.p>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">

              <div>
                <h2 className="text-3xl mb-8 text-[#0A0A0A]">
                  Send Us a <span className="italic" style={{ color: '#D4AF37' }}>Message</span>
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[#0A0A0A] mb-2 tracking-wider text-sm">NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#0A0A0A] mb-2 tracking-wider text-sm">EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#0A0A0A] mb-2 tracking-wider text-sm">PHONE</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#0A0A0A] mb-2 tracking-wider text-sm">MESSAGE</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#B8860B] transition-all duration-300 tracking-wider"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="bg-[#0A0A0A] p-10 text-white">
                <h2 className="text-3xl mb-8" style={{ color: '#D4AF37' }}>
                  Get In Touch
                </h2>
                <div className="space-y-6 mb-10">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                    <div>
                      <h3 className="mb-1">Address</h3>
                      <p className="text-[#9CA3AF]">123 Luxury Avenue<br />Downtown District, NY 10001</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                    <div>
                      <h3 className="mb-1">Phone</h3>
                      <p className="text-[#9CA3AF]">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                    <div>
                      <h3 className="mb-1">Email</h3>
                      <p className="text-[#9CA3AF]">reservations@mazban.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 mt-1 flex-shrink-0" style={{ color: '#D4AF37' }} />
                    <div>
                      <h3 className="mb-1">Hours</h3>
                      <p className="text-[#9CA3AF]">
                        Mon-Fri: 11am - 11pm<br />
                        Sat: 10am - 12am<br />
                        Sun: 10am - 10pm
                      </p>
                    </div>
                  </div> 
                </div>

                <div>
                  <h3 className="mb-4" style={{ color: '#D4AF37' }}>Follow Us</h3>
                  <div className="flex space-x-4">
                    {[Facebook, Instagram, Twitter].map((Icon, index) => (
                      <a
                        key={index}
                        href="#"
                        className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK_HERE"
            className="w-full h-full"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>

      </div>
      <Footer />

    </>
  );
};

export default Contact;

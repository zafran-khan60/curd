import React from 'react'
import { motion } from 'motion/react'
import { FaChevronRight } from "react-icons/fa";
import homeimage from '../assets/home.jfif'
import OurStory from './OurStory';
import Services from './Services';
import Featured from './Featured';
import Events from './HomeEventsSection';
import Testimonials from './Testimonials';
import Gallery from './Gallery';
import { useNavigate } from 'react-router-dom';
import Reservation from './Reservation';
import Footer from './Footer';
import './Home.css'
import Navbar from './Navbar';

const Home = () => {
  const navigate = useNavigate()


  return (
    <>
      <Navbar />
      <div className="home-wrapper">
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-grid">

              <motion.div
                className="hero-text"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="hero-heading">
                  <span className="white-text">Experience</span><br />
                  <span className="gold-text">Culinary Excellence</span>
                </h1>

                <p className="hero-para">
                  Where timeless <span className="italic-text">elegance</span> meets modern
                  gastronomy. Indulge in an unforgettable journey of flavors.
                </p>

                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => navigate('/menu')}>
                    ORDER NOW <FaChevronRight />
                  </button>

                  <button className="btn-outline" onClick={() => navigate('/menu')}>
                    VIEW MENU
                  </button>
                </div>
              </motion.div>

              <motion.div
                className="hero-image-wrapper"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="image-border">
                  <img src={homeimage} alt="Fine Dining" />
                </div>
                <div className="image-box"></div>
              </motion.div>

            </div>
          </div>
        </section>
      </div>
      <OurStory />
      <Services />
      <Featured />
      <Events />
      <Testimonials />
      <Gallery />
      <Reservation />
      <Footer />
    </>
  )
}

export default Home

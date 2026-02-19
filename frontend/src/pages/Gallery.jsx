import React from 'react';
import { motion } from 'motion/react';
import gallery2 from '../assets/Gallery-images/gallery (2).jfif'
import './Gallery.css';

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="gallery-container">

        {/* Header */}
        <div className="gallery-header">
          <h2 className="gallery-heading">
            <span className="gold-italic">Gallery</span>
          </h2>
          <p className="gallery-subtitle">
            A visual journey through our culinary artistry
          </p>
        </div>

        {/* Images */}
        <div className="gallery-grid">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="gallery-item"
          >
            <img
              src="https://images.unsplash.com/photo-1551218808-94e220e084d2?crop=entropy&cs=tinysrgb&fit=max&w=600"
              alt="Gallery 1"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="gallery-item"
          >
            <img
              src='https://plus.unsplash.com/premium_photo-1700746098722-ddb3f7042b98?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZvb2QlMjBwaG90b2dyYXBoeXxlbnwwfHwwfHx8MA%3D%3D'
              alt="Gallery 2"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="gallery-item"
          >
            <img
              src="https://images.unsplash.com/photo-1556741601-487d577bc244?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGZvb2QlMjBwaG90b2dyYXBoeXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Gallery 3"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="gallery-item"
          >
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?crop=entropy&cs=tinysrgb&fit=max&w=600"
              alt="Gallery 4"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="gallery-item"
          >
            <img
              src="https://images.unsplash.com/photo-1593504049359-74330189a345?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGl6emF8ZW58MHx8MHx8fDA%3D"
              alt="Gallery 5"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="gallery-item"
          >
            <img
              src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D"
              alt="Gallery 6"
            />
            <div className="gallery-overlay"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;

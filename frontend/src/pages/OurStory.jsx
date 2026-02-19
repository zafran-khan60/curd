import React from 'react'
import ourstoryimage from '../assets/ourstory-image.jfif'
import { ChevronRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import './OurStory.css'



const OurStory = () => {
    const navigate = useNavigate()


  return (
    <div className="ourstory-wrapper">
      <div className="ourstory-container">
       
          <div className="ourstory-grid">

            <div className="image-wrapper">
              <img
                src={ourstoryimage}
                alt="Our Chef"
              />
              <div className="image-overlay"></div>
            </div>

            <div className="story-content">
              <h2 className="story-heading">
                Our <span className="gold-italic">Story</span>
              </h2>

              <p className="story-text">
                Founded in 2015, Aamir has been at the forefront of culinary innovation,
                blending traditional techniques with modern artistry. Our award-winning chefs
                craft each dish with precision and passion.
              </p>

              <p className="story-text">
                We source only the finest ingredients from around the world, ensuring every
                plate tells a story of quality and dedication.
              </p>

              <button
                onClick={() => navigate('/about')}
                className="story-button"
              >
                READ OUR STORY
                <ChevronRight className="story-icon" />
              </button>
            </div>

          </div>
        
      </div>
    </div>
  )
}

export default OurStory

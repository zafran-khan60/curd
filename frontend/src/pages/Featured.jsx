import React from 'react'
import { ChevronRight } from 'lucide-react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from 'react-router-dom';
import './Featured.css'
import dish1 from '../assets/dish1.avif'
import dish2 from '../assets/dish2.avif'
import dish3 from '../assets/dish3.avif'

const Featured = () => {
  const navigate = useNavigate()
  return (
    <>
    <section 
    className="featured-section">
      <div className="featured-container">

        
        <div className="featured-header">
          <h2 className="featured-heading">
            Featured <span className="gold-italic">Menu</span>
          </h2>
          <p className="featured-subtitle">
            Discover our chef's signature creations
          </p>
        </div>

        
        <div className="featured-grid">

          <div className="featured-card">
            <div className="featured-image">
              <img src={dish1} alt="Dish 1" />
              <div className="featured-overlay">
                <button className="add-btn">ADD TO CART</button>
              </div>
            </div>
            <div className="featured-content">
              <h3>Grilled Steak</h3>
              <p>Perfectly grilled steak with gourmet sauce</p>
              <div className="featured-footer">
                <span className="price">Rs. 450</span>
                <span className="category">Main</span>
              </div>
            </div>
          </div>

          <div className="featured-card">
            <div className="featured-image">
              <img src={dish2} alt="Dish 2" />
              <div className="featured-overlay">
                <button className="add-btn">ADD TO CART</button>
              </div>
            </div>
            <div className="featured-content">
              <h3>Seafood Pasta</h3>
              <p>Fresh seafood tossed in creamy pasta</p>
              <div className="featured-footer">
                <span className="price">Rs. 499</span>
                <span className="category">Pasta</span>
              </div>
            </div>
          </div>

          <div className="featured-card">
            <div className="featured-image">
              <img src={dish3} alt="Dish 3" />
              <div className="featured-overlay">
                <button className="add-btn">ADD TO CART</button>
              </div>
            </div>
            <div className="featured-content">
              <h3>Chocolate Dessert</h3>
              <p>Rich chocolate dessert with dark cocoa</p>
              <div className="featured-footer">
                <span className="price">Rs. 220</span>
                <span className="category">Dessert</span>
              </div>
            </div>
          </div>

        </div>

        {/* Button */}
        <div className="featured-button">
          <button onClick={()=> {navigate('/menu')}} className="view-menu-btn">
            VIEW FULL MENU
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
    
    </>
  )
}
export default Featured



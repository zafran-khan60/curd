import React from 'react'
import Slider from 'react-slick'
import './Testimonials.css'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Testimonials = () => {

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  }

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

       
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            What Our <span className="gold-italic">Customers</span> Say
          </h2>
          <p className="testimonials-subtitle">
            Trusted by discerning diners worldwide
          </p>
        </div>

        <Slider {...sliderSettings}>
         
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">
              "Absolutely phenomenal experience. The flavors were unforgettable!"
            </p>
            <div className="testimonial-user">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Customer" />
              <div>
                <h4>John Smith</h4>
                <span>Food Critic</span>
              </div>
            </div>
          </div>

         
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">
              "A perfect blend of elegance and taste. Highly recommended!"
            </p>
            <div className="testimonial-user">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" />
              <div>
                <h4>Emily Rose</h4>
                <span>Restaurant Blogger</span>
              </div>
            </div>
          </div>

          
          <div className="testimonial-card">
            <div className="stars">★★★★☆</div>
            <p className="testimonial-text">
              "Exceptional service and amazing food presentation."
            </p>
            <div className="testimonial-user">
              <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="Customer" />
              <div>
                <h4>Michael Lee</h4>
                <span>Entrepreneur</span>
              </div>
            </div>
          </div>
        </Slider>

      </div>
    </section>
  )
}

export default Testimonials

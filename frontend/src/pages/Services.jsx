import React from 'react'
import { Utensils, Truck, Calendar, Home } from 'lucide-react'
import './Services.css'

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-container">

       
        <div className="services-header">
          <h2 className="services-heading">
            Our <span className="gold-italic">Services</span>
          </h2>
          <p className="services-subtitle">
            Exceptional experiences tailored to your every need
          </p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">
              <Utensils />
            </div>
            <h3 className="service-title">Fine Dining</h3>
            <p className="service-desc">
              Experience Michelin-level cuisine in an elegant atmosphere
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Truck />
            </div>
            <h3 className="service-title">Food Delivery</h3>
            <p className="service-desc">
              Luxury dining delivered to your doorstep with care
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Calendar />
            </div>
            <h3 className="service-title">Events & Catering</h3>
            <p className="service-desc">
              Bespoke catering for corporate and private events
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Home />
            </div>
            <h3 className="service-title">Shade Hall Booking</h3>
            <p className="service-desc">
              Premium banquet hall for your special occasions
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Services

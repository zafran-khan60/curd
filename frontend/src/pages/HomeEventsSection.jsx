import React from 'react'
import events1 from '../assets/events-images/events (5).jfif'
import events3 from '../assets/events-images/events (11).jfif'
import events4 from '../assets/events-images/events (9).jfif'
import './HomeEventsSection.css'

const HomeEventsSection = () => {

  
  const onNavigate = (section) => {
    console.log("Navigate to:", section);
  }

  return (
    <section className="events-section">
      <div className="events-container">

      
        <div className="events-header">
          <h2 className="events-title">
            Host Your <span className="gold-italic">Events</span>
          </h2>
          <p className="events-subtitle">
            Create unforgettable moments in our luxurious venues
          </p>
        </div>

      
        <div className="events-grid">

          <div className="event-card">
            <img
              src={events1}
              alt="Corporate Event"
              className="event-image"
            />
            <div className="event-content">
              <h3>Corporate Event</h3>
              <p>Host productive and elegant corporate events in our sophisticated spaces.</p>
              <button onClick={() => onNavigate('corporate')}>LEARN MORE</button>
            </div>
          </div>

          <div className="event-card">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?fit=crop&w=800&q=80"
              alt="Wedding"
              className="event-image"
            />
            <div className="event-content">
              <h3>Weddings</h3>
              <p>Celebrate your special day with our luxurious wedding venues and catering services.</p>
              <button onClick={() => onNavigate('weddings')}>LEARN MORE</button>
            </div>
          </div>

          <div className="event-card">
            <img
              src={events3}
              alt="Private Party"
              className="event-image"
            />
            <div className="event-content">
              <h3>Private Party</h3>
              <p>Host intimate private parties in our elegant banquet halls with bespoke services.</p>
              <button onClick={() => onNavigate('private-party')}>LEARN MORE</button>
            </div>
          </div>

        </div>

       
        <div className="shade-hall">
          <img
            src={events4}
            alt="Shade Hall"
            className="shade-image"
          />
          <div className="shade-content">
            <h3>The <span className="gold-italic">Shade Hall</span></h3>
            <p>
              Our premium banquet hall accommodates up to 200 guests with state-of-the-art
              facilities and elegant décor.
            </p>
            <button onClick={() => onNavigate('shade-hall')}>BOOK NOW</button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default HomeEventsSection

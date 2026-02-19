import React from 'react';
import './Reservation.css';

const Reservation = () => {


  return (
    <section className="reservation-section">
      <div className="reservation-container">
        <h2 className="reservation-heading">
          Reserve Your <span className="gold-italic">Experience</span>
        </h2>
        <p className="reservation-subtitle">
          Indulge in an evening of culinary excellence. Book your table today and discover why
          Aamir is the choice of connoisseurs.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="reservation-btn"
        >
          MAKE A RESERVATION
        </button>
      </div>
    </section>
  );
}

export default Reservation;

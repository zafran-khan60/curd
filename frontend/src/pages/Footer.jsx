import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div>
            <h3 className="footer-brand">Aamir</h3>
            <p className="footer-text">
              Experience the art of fine dining where culinary excellence meets luxurious ambiance.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-icon"><Facebook /></a>
              <a href="#" className="footer-social-icon"><Instagram /></a>
              <a href="#" className="footer-social-icon"><Twitter /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">QUICK LINKS</h4>
            <ul className="footer-list">
              {['About Us', 'Menu', 'Events', 'Shade Hall', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="footer-heading">OPENING HOURS</h4>
            <ul className="footer-list">
              <li className="footer-hour"><span>Monday - Friday</span> <span>11am - 11pm</span></li>
              <li className="footer-hour"><span>Saturday</span> <span>10am - 12am</span></li>
              <li className="footer-hour"><span>Sunday</span> <span>10am - 10pm</span></li>
            </ul>
          </div>

         
          <div>
            <h4 className="footer-heading">CONTACT US</h4>
            <ul className="footer-contact">
              <li>
                <MapPin className="footer-icon" />
                <span>123 Luxury Avenue, Downtown District, NY 10001</span>
              </li>
              <li>
                <Phone className="footer-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <Mail className="footer-icon" />
                <span>reservations@Aamir.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Aamir Fine Foods. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

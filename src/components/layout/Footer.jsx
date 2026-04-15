import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        
        {/* LEFT */}
        <div className="footer-left">
          <h2>ATELIER MONO</h2>
          <p>
            A curated selection of objects for the modern sanctuary.
            Focused on form, function, and the beauty of minimalism.
          </p>
        </div>

        {/* SHOP */}
        <div className="footer-col">
          <h4>SHOP</h4>
          <ul>
            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Archive</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-col">
          <h4>SUPPORT</h4>
          <ul>
            <li>Help</li>
            <li>Returns</li>
            <li>Shipping</li>
            <li>Terms</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">
          <h4>NEWSLETTER</h4>
          <p>
            Join our list for editorial updates and private previews.
          </p>

          <div className="newsletter-input">
            <input type="email" placeholder="Email Address" />
            <span>→</span>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 ELECTROMART BY ROBERA. ALL RIGHTS RESERVED.</p>

        <div className="footer-socials">
          <span>INSTAGRAM</span>
          <span>PINTEREST</span>
          <span>VIMEO</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
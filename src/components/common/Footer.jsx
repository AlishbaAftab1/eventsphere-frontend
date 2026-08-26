import { Link } from "react-router-dom";
import {
  CalendarDays,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">

      {/* =========================
          MAIN FOOTER
      ========================== */}
      <div className="container-custom footer-main">

        {/* BRAND */}
        <div className="footer-brand-section">

          <Link to="/" className="footer-brand">
            <span className="footer-brand-icon">
              <CalendarDays size={21} />
            </span>

            <span>
              Event<span>Sphere</span>
            </span>
          </Link>

          <p className="footer-description">
            A professional college event management platform
            designed to connect students, organizers and
            administrators in one place.
          </p>

          {/* SOCIAL */}
          <div className="footer-socials">

            <a
              href="#"
              className="footer-social"
              aria-label="Facebook"
              onClick={(e) => e.preventDefault()}
            >
              f
            </a>

            <a
              href="#"
              className="footer-social"
              aria-label="Instagram"
              onClick={(e) => e.preventDefault()}
            >
              ◎
            </a>

            <a
              href="#"
              className="footer-social"
              aria-label="LinkedIn"
              onClick={(e) => e.preventDefault()}
            >
              in
            </a>

          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">

          <h5>Quick Links</h5>

          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>

        </div>

        {/* PLATFORM */}
        <div className="footer-column">

          <h5>Platform</h5>

          <Link to="/events">
            Discover Events
          </Link>

          <Link to="/login">
            Participant Login
          </Link>

          <Link to="/register">
            Create Account
          </Link>

          <span className="footer-static-link">
            Digital Certificates
          </span>

        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">

          <h5>Get In Touch</h5>

          <div className="footer-contact-item">
            <span>
              <Mail size={17} />
            </span>

            <p>
              eventsphere@example.com
            </p>
          </div>

          <div className="footer-contact-item">
            <span>
              <MapPin size={17} />
            </span>

            <p>
              College Campus
            </p>
          </div>

          <div className="footer-contact-item">
            <span>
              <CalendarDays size={17} />
            </span>

            <p>
              Mon - Fri Support
            </p>
          </div>

        </div>

      </div>

      {/* =========================
          BOTTOM FOOTER
      ========================== */}
      <div className="footer-bottom">

        <div className="container-custom footer-bottom-inner">

          <p>
            © {new Date().getFullYear()} EventSphere.
            All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <span>
              College Event Information System
            </span>
          </div>

          <button
            type="button"
            className="footer-top-button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={18} />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
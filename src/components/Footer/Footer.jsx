import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          <div className="footer-column">
            <h2 className="footer-logo">
              Spice Garden
            </h2>

            <p className="footer-text">
              Experience authentic flavors,
              exceptional hospitality, and
              unforgettable dining moments
              crafted with passion.
            </p>

            <div className="footer-socials">

              <a
                href="#"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>

            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>

            <ul>
              <li>
                <a href="#home">Home</a>
              </li>

              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#menu">Menu</a>
              </li>

              <li>
                <a href="#gallery">Gallery</a>
              </li>

              <li>
                <a href="#reviews">Reviews</a>
              </li>

              <li>
                <a href="#reservation">
                  Reservation
                </a>
              </li>

              <li>
                <a href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact Info</h3>

            <div className="footer-contact">

              <div>
                <FaMapMarkerAlt />
                <span>
                  Hyderabad, Telangana,
                  India
                </span>
              </div>

              <div>
                <FaPhoneAlt />
                <span>
                  +91 98765 43210
                </span>
              </div>

              <div>
                <FaEnvelope />
                <span>
                  info@spicegarden.com
                </span>
              </div>

            </div>
          </div>

          <div className="footer-column">
            <h3>Newsletter</h3>

            <p>
              Subscribe to receive special
              offers and updates.
            </p>

            <form className="newsletter-form">

              <input
                type="email"
                placeholder="Your Email"
              />

              <button type="submit">
                Subscribe
              </button>

            </form>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Spice Garden
            Restaurant. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="contact section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Contact Us
          </span>

          <h2 className="section-title">
            We'd Love To Hear From You
          </h2>

          <p className="section-description">
            Visit us, call us, or reserve your
            table online. We are always ready
            to serve you.
          </p>
        </div>

        <div className="contact-grid">

          <motion.div
            className="contact-info"
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="contact-card">
              <FaMapMarkerAlt />
              <div>
                <h3>Address</h3>
                <p>
                  123 Food Street,
                  Hyderabad,
                  Telangana,
                  India
                </p>
              </div>
            </div>

            <div className="contact-card">
              <FaPhoneAlt />
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-card">
              <FaEnvelope />
              <div>
                <h3>Email</h3>
                <p>
                  info@spicegarden.com
                </p>
              </div>
            </div>

            <div className="contact-card">
              <FaClock />
              <div>
                <h3>Opening Hours</h3>
                <p>
                  Mon - Sun
                  <br />
                  11:00 AM - 11:00 PM
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-contact"
            >
              <FaWhatsapp />
              Chat On WhatsApp
            </a>

          </motion.div>

          <motion.div
            className="contact-map"
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              title="Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6642020676046!2d78.4867!3d17.385!2m3!1f0!2f0!3f0!"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
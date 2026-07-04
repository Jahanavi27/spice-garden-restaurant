import { motion } from "framer-motion";
import { Link } from "react-scroll";
import "./Hero.css";
import heroBg from "../../assets/images/hero/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <motion.span
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Premium Fine Dining Experience
        </motion.span>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Spice Garden Restaurant
        </motion.h1>

        <motion.h2
          className="hero-tagline"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Authentic Flavors. Memorable Moments.
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          Experience a world of rich aromas, exquisite dishes,
          and unforgettable dining moments crafted by our
          expert chefs with passion and authenticity.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
        >
          <Link
            to="menu"
            smooth={true}
            duration={600}
            offset={-80}
          >
            <button className="btn-primary">
              View Menu
            </button>
          </Link>

          <Link
            to="reservation"
            smooth={true}
            duration={600}
            offset={-80}
          >
            <button className="btn-secondary">
              Book Table
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
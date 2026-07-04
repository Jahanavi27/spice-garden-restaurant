import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "./About.css";
import aboutImage from "../../assets/images/restaurant/about.jpg";

const stats = [
  {
    value: "15+",
    label: "Years Experience",
  },
  {
    value: "50,000+",
    label: "Happy Customers",
  },
  {
    value: "100+",
    label: "Menu Items",
  },
  {
    value: "4.9",
    label: "Average Rating",
  },
];

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -60 }}
            animate={
              inView
                ? { opacity: 1, x: 0 }
                : {}
            }
            transition={{ duration: 0.8 }}
          >
            <img
              src={aboutImage}
              alt="Restaurant Interior"
            />
          </motion.div>

          <motion.div
            className="about-content"
            ref={ref}
            initial={{ opacity: 0, x: 60 }}
            animate={
              inView
                ? { opacity: 1, x: 0 }
                : {}
            }
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">
              About Us
            </span>

            <h2 className="section-title">
              Where Culinary Excellence Meets
              Timeless Hospitality
            </h2>

            <p>
              Spice Garden Restaurant has been
              serving exceptional cuisine for over
              15 years. Our chefs blend authentic
              traditions with contemporary
              techniques to create unforgettable
              dining experiences.
            </p>

            <p>
              Every ingredient is carefully
              selected, every dish is crafted with
              passion, and every guest is welcomed
              like family.
            </p>

            <div className="mission-box">
              <h3>Our Mission</h3>
              <p>
                To deliver authentic flavors,
                impeccable service, and memorable
                moments for every guest.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, y: 40 }}
              animate={
                inView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
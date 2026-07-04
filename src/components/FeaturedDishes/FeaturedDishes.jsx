import "./FeaturedDishes.css";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { featuredDishes } from "../../data/featuredDishes";

const FeaturedDishes = () => {
  return (
    <section
      id="featured"
      className="featured section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Chef Recommendations
          </span>

          <h2 className="section-title">
            Featured Signature Dishes
          </h2>

          <p className="section-description">
            Discover our most loved dishes crafted
            with premium ingredients and authentic
            recipes that keep guests coming back.
          </p>
        </div>

        <div className="featured-grid">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              className="dish-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="dish-image-wrapper">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="dish-image"
                />
              </div>

              <div className="dish-content">
                <div className="dish-header">
                  <h3>{dish.name}</h3>
                  <span className="dish-price">
                    {dish.price}
                  </span>
                </div>

                <p>{dish.description}</p>

                <div className="dish-footer">
                  <div className="dish-rating">
                    <FaStar />
                    <span>{dish.rating}</span>
                  </div>

                  <button className="order-btn">
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedDishes;
import "./Reviews.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { reviewData } from "../../data/reviewData";

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cardsPerView = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    if (currentIndex >= reviewData.length - cardsPerView) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex === 0) {
      setCurrentIndex(reviewData.length - cardsPerView);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section
      id="reviews"
      className="reviews section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Testimonials
          </span>

          <h2 className="section-title">
            What Our Guests Say
          </h2>

          <p className="section-description">
            Thousands of customers have trusted
            Spice Garden Restaurant for memorable
            dining experiences.
          </p>
        </div>

        <div className="reviews-slider">

          <button
            className="slider-btn left"
            onClick={prevSlide}
          >
            <FaChevronLeft />
          </button>

          <div className="reviews-track">
            {reviewData
              .slice(
                currentIndex,
                currentIndex + cardsPerView
              )
              .map((review, index) => (
                <motion.div
                  key={review.id}
                  className="review-card"
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <img
                    src={review.image}
                    alt={review.name}
                    className="review-avatar"
                  />

                  <h3>{review.name}</h3>

                  <div className="review-stars">
                    {[...Array(review.rating)].map(
                      (_, i) => (
                        <FaStar key={i} />
                      )
                    )}
                  </div>

                  <p>
                    "{review.review}"
                  </p>
                </motion.div>
              ))}
          </div>

          <button
            className="slider-btn right"
            onClick={nextSlide}
          >
            <FaChevronRight />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Reviews;
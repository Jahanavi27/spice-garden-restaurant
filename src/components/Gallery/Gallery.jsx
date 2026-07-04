import "./Gallery.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { galleryData } from "../../data/galleryData";
import { FaTimes, FaSearchPlus } from "react-icons/fa";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <section
      id="gallery"
      className="gallery section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Our Gallery
          </span>

          <h2 className="section-title">
            A Glimpse Of Our Experience
          </h2>

          <p className="section-description">
            Explore our signature dishes,
            elegant interiors, talented chefs,
            and memorable dining atmosphere.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryData.map((item, index) => (
            <motion.div
              key={item.id}
              className="gallery-item"
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              onClick={() =>
                setSelectedImage(item.image)
              }
            >
              <img
                src={item.image}
                alt={`Gallery ${item.id}`}
              />

              <div className="gallery-overlay">
                <FaSearchPlus />
              </div>
            </motion.div>
          ))}
        </div>

        {selectedImage && (
          <div
            className="lightbox"
            onClick={() =>
              setSelectedImage(null)
            }
          >
            <button
              className="lightbox-close"
              onClick={() =>
                setSelectedImage(null)
              }
            >
              <FaTimes />
            </button>

            <img
              src={selectedImage}
              alt="Gallery Preview"
              className="lightbox-image"
            />
          </div>
        )}

      </div>
    </section>
  );
};

export default Gallery;
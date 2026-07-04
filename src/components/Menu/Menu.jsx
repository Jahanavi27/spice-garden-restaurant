import "./Menu.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData } from "../../data/menuData";

const categories = [
  "All",
  "Starters",
  "Main Course",
  "Biryani",
  "Chinese",
  "Desserts",
  "Beverages",
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuData
      : menuData.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section
      id="menu"
      className="menu section-padding"
    >
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">
            Our Menu
          </span>

          <h2 className="section-title">
            Explore Our Delicious Menu
          </h2>

          <p className="section-description">
            Carefully crafted dishes made from
            premium ingredients and authentic
            recipes.
          </p>
        </div>

        <div className="menu-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-btn active-filter"
                  : "filter-btn"
              }
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="menu-grid"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                className="menu-card"
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.8,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <div className="menu-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-image"
                  />
                </div>

                <div className="menu-content">
                  <div className="menu-header">
                    <h3>{item.name}</h3>

                    <span className="menu-price">
                      {item.price}
                    </span>
                  </div>

                  <p>{item.description}</p>

                  <button className="menu-order-btn">
                    Add To Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Menu;
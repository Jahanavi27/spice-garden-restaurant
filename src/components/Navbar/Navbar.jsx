import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    "Home",
    "About",
    "Menu",
    "Gallery",
    "Reviews",
    "Reservation",
    "Contact",
  ];

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
      aria-label="Main Navigation"
    >
      <div className="container navbar-container">
        <div className="logo">
          <h2>Spice Garden</h2>
        </div>

        <nav className="desktop-nav">
          {navLinks.map((item) => (
            <Link
              key={item}
              activeClass="active-link"
              to={item.toLowerCase()}
              spy={true}
              smooth={true}
              offset={-80}
              duration={600}
            >
              {item}
            </Link>
          ))}
        </nav>

        <button className="book-btn">
          Book Table
        </button>

        <button
          className="menu-toggle"
          aria-label="Toggle Navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((item) => (
          <Link
            key={item}
            activeClass="active-link"
            to={item.toLowerCase()}
            spy={true}
            smooth={true}
            offset={-80}
            duration={600}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </Link>
        ))}

        <button className="book-btn mobile-book-btn">
          Book Table
        </button>
      </div>
    </header>
  );
};

export default Navbar;
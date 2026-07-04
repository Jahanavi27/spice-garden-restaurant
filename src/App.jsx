import { useEffect, useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import FeaturedDishes from "./components/FeaturedDishes/FeaturedDishes";
import Menu from "./components/Menu/Menu";
import Gallery from "./components/Gallery/Gallery";
import Reviews from "./components/Reviews/Reviews";
import Reservation from "./components/Reservation/Reservation";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import Loader from "./common/Loader/Loader";
import ScrollProgress from "./common/ScrollProgress/ScrollProgress";
import BackToTop from "./common/BackToTop/BackToTop";
import WhatsAppButton from "./common/WhatsAppButton/WhatsAppButton";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />

        <About />

        <FeaturedDishes />

        <Menu />

        <Gallery />

        <Reviews />

        <Reservation />

        <Contact />
      </main>

      <Footer />

      <WhatsAppButton />

      <BackToTop />
    </>
  );
}

export default App;
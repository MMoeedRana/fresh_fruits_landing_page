import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Menus from "./components/Menus/Menus";
import Banner from "./components/Banners/Banner";
import Banner2 from "./components/Banners/Banner2";
import Footer from "./components/Footer/Footer";
import Contact from "./components/Contact/Contact";
import BackToTop from "./components/BackToTop/BackToTop";

const App = () => {
  return (
    <>
      <main className="overflow-x-hidden">
        <Navbar />
        <Hero />
        <Menus />
        <Banner />
        <Banner2 />
        <Contact />
        <Footer />
        <BackToTop />
      </main>
    </>
  );
};

export default App;

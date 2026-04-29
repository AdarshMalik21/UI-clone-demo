import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tools from "./components/Tools";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import DSA from "./components/DSA";
import CorePrinciples from "./components/CorePrinciples";
import GetInTouch from "./components/GetInTouch";
import Mission from "./components/Mission";

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Tools />
      <About />
      <Services />
      <Mission />
      <Testimonials />
      <DSA />
      <CorePrinciples />
      <GetInTouch />
      <Footer />
    </div>
  );
};

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Features from './components/Features';
import Templates from './components/Templates';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Features />
      <Experience />
      <Templates />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;

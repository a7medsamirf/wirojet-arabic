import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ContactSection from './components/ContactSection';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-rubik selection:bg-primary-200 selection:text-primary-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <ContactSection />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
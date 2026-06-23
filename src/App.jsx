import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Global Components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

// Homepage Sections
import Hero from './sections/Hero';
import Highlights from './sections/Highlights';
import About from './sections/About';
import Services from './sections/Services';
import VideoExperience from './sections/VideoExperience';
import InstagramReels from './sections/InstagramReels';
import PortfolioGallery from './sections/PortfolioGallery';
import VirtualTour from './sections/VirtualTour';
import Packages from './sections/Packages';
import WhyChooseUs from './sections/WhyChooseUs';
import Testimonials from './sections/Testimonials';
import EventCalendar from './sections/EventCalendar';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

// Global styles overrides
import './App.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Premium Loader Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col min-h-screen bg-luxury-black text-luxury-ivory overflow-x-hidden"
        >
          {/* Header Navigation */}
          <Navbar />

          {/* Homepage Sections */}
          <main className="flex-grow">
            <Hero />
            <Highlights />
            <About />
            <Services />
            <VideoExperience />
            <InstagramReels />
            <PortfolioGallery />
            <VirtualTour />
            <Packages />
            <WhyChooseUs />
            <Testimonials />
            <EventCalendar />
            <FAQ />
            <Contact />
          </main>

          {/* Footer & Actions */}
          <Footer />
          <FloatingActions />
        </motion.div>
      )}
    </>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaCalendarCheck, FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress indicator calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Virtual Tour', href: '#virtual-tour' },
    { name: 'Packages', href: '#packages' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-luxury-black/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Indicator */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-white/5">
          <div 
            className="h-full bg-gold-gradient transition-all duration-100 ease-out" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 font-serif text-xl md:text-2xl text-gold-gradient tracking-widest font-light">
            <span className="text-gold text-2xl">⚜</span>
            <div className="flex flex-col">
              <span className="leading-tight uppercase font-medium">Royal</span>
              <span className="text-[9px] tracking-[0.3em] text-luxury-ivory/60 font-sans uppercase -mt-0.5">Celebrations</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-luxury-ivory/80 hover:text-gold transition-colors duration-300 font-sans"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-luxury-ivory/80 hover:text-gold transition-colors font-sans"
            >
              <FaPhoneAlt className="text-gold" />
              <span>Call Us</span>
            </a>
            <a
              href="#contact"
              className="relative px-5 py-2.5 text-xs uppercase tracking-widest text-luxury-black font-semibold bg-gold-gradient rounded-sm overflow-hidden group hover:shadow-gold/20 hover:shadow-lg transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-1">
                <FaCalendarCheck />
                Book Venue Visit
              </span>
              {/* Button Hover Glow Layer */}
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-luxury-ivory/90 hover:text-gold text-xl transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden w-full bg-luxury-black border-b border-white/10 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xs uppercase tracking-[0.25em] text-luxury-ivory/80 hover:text-gold transition-colors font-sans py-2 border-b border-white/5"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-white/10">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-luxury-ivory/80 hover:text-gold py-2 transition-colors font-sans"
                  >
                    <FaPhoneAlt className="text-gold" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center py-3 text-xs uppercase tracking-widest text-luxury-black font-semibold bg-gold-gradient rounded-sm flex items-center justify-center gap-1 shadow-md"
                  >
                    <FaCalendarCheck />
                    Book Venue Visit
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

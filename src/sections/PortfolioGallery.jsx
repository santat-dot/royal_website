import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSearchPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { GALLERY } from '../data/mockData';

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = ['All', 'Weddings', 'Receptions', 'Decoration', 'Stage Setup', 'Catering', 'Lighting', 'Couple Entries'];

  const filteredItems = activeFilter === 'All'
    ? GALLERY
    : GALLERY.filter(item => item.category === activeFilter);

  const openLightbox = (index) => {
    // Find absolute index in the filtered items array
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] rounded-full bg-maroon/5 blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Visual Splendor</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Portfolio Gallery
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Gallery Filters */}
        <div className="flex items-center justify-center gap-3 flex-wrap mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-sm text-xs uppercase tracking-widest transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold-gradient text-luxury-black font-semibold shadow-md'
                  : 'bg-white/5 text-luxury-ivory/60 hover:bg-white/10 hover:text-luxury-ivory border border-white/5'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Layout Grid using CSS columns */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid relative rounded-sm overflow-hidden group cursor-zoom-in border border-white/5 shadow-lg bg-luxury-darkGray"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 z-10">
                  <div className="self-end w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-gold border border-white/10">
                    <FaSearchPlus size={12} />
                  </div>
                  <div>
                    <span className="text-[9px] text-gold uppercase tracking-widest font-semibold">{item.category}</span>
                    <h4 className="text-xs text-luxury-ivory font-medium tracking-wide mt-1 uppercase">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/95 p-4"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-luxury-ivory hover:text-gold border border-white/10 hover:border-gold/50 flex items-center justify-center transition-colors"
              aria-label="Close lightbox"
            >
              <FaTimes size={16} />
            </button>

            {/* Left navigation */}
            <button
              onClick={prevImage}
              className="absolute left-6 z-40 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-luxury-ivory hover:text-gold border border-white/10 hover:border-gold/50 flex items-center justify-center transition-colors"
              aria-label="Previous image"
            >
              <FaChevronLeft size={16} />
            </button>

            {/* Image display card */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center bg-luxury-darkGray border border-gold/30 rounded-sm overflow-hidden shadow-2xl"
            >
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain"
              />
              <div className="w-full bg-luxury-black p-4 text-center border-t border-white/5">
                <span className="text-[10px] text-gold uppercase tracking-[0.2em] font-semibold">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-base text-luxury-ivory font-medium mt-1 uppercase tracking-wide">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right navigation */}
            <button
              onClick={nextImage}
              className="absolute right-6 z-40 w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-luxury-ivory hover:text-gold border border-white/10 hover:border-gold/50 flex items-center justify-center transition-colors"
              aria-label="Next image"
            >
              <FaChevronRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

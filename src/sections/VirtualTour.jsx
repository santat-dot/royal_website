import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCompass, FaChevronLeft, FaChevronRight, FaHandPointer } from 'react-icons/fa';

export default function VirtualTour() {
  const [activeTour, setActiveTour] = useState('hall'); // hall, stage, seating, drone, 360
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);

  const tours = {
    hall: {
      title: "Grand Hall Tour",
      description: "A wide, majestic view of our main banquet hall detailing the central carpet, acoustic wood panels, and cooling vents.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85",
    },
    stage: {
      title: "VIP Stage Tour",
      description: "View the elevated luxury stage featuring rose gold floral frames, spot lighting, and comfort suites access steps.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
    },
    seating: {
      title: "Royal Seating Tour",
      description: "Step into the guest seating area configured with premium fabrics, crystal table settings, and pristine cutlery.",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=85",
    },
    drone: {
      title: "Cinematic Drone View",
      description: "A breathtaking aerial perspective showing the sprawling lawns, fountain entry pathway, and parking bay structure.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    },
    panorama: {
      title: "360° Interactive Panorama",
      description: "Click and drag or swipe to explore the ballroom dynamically in a 360° horizontal perspective.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=90", // Ultra-wide image
      is360: true,
    }
  };

  // Reset drag position on tour change
  useEffect(() => {
    setDragOffset(0);
  }, [activeTour]);

  // Drag handlers for 360° simulation
  const handleMouseDown = (e) => {
    if (activeTour !== 'panorama') return;
    isDragging.current = true;
    startX.current = e.pageX - dragOffset;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - startX.current;
    
    // Bounded drag offset (simulate wrapping or panning range)
    const maxPan = 400; // Limits how far we can pan left/right
    const boundedX = Math.max(-maxPan, Math.min(maxPan, x));
    setDragOffset(boundedX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Touch support
  const handleTouchStart = (e) => {
    if (activeTour !== 'panorama') return;
    isDragging.current = true;
    startX.current = e.touches[0].pageX - dragOffset;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const x = e.touches[0].pageX - startX.current;
    const maxPan = 400;
    const boundedX = Math.max(-maxPan, Math.min(maxPan, x));
    setDragOffset(boundedX);
  };

  return (
    <section id="virtual-tour" className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] rounded-full bg-maroon/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Immersive Experience</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Virtual Venue Tour
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Tour Control Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              {Object.keys(tours).map((tourKey) => (
                <button
                  key={tourKey}
                  onClick={() => setActiveTour(tourKey)}
                  className={`w-full text-left p-5 rounded-sm border uppercase tracking-widest text-xs font-semibold flex items-center justify-between transition-all duration-300 ${
                    activeTour === tourKey
                      ? 'bg-gold-gradient text-luxury-black border-gold shadow-lg'
                      : 'bg-white/5 text-luxury-ivory/70 border-white/10 hover:border-gold/30 hover:text-gold'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <FaCompass size={14} className={activeTour === tourKey ? 'animate-spin-slow' : ''} />
                    {tours[tourKey].title}
                  </span>
                  {tours[tourKey].is360 && (
                    <span className="text-[9px] bg-maroon/20 text-gold-light border border-gold/40 px-2 py-0.5 rounded-full font-sans uppercase font-bold">
                      360°
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Tour Description Details Card */}
            <motion.div
              key={activeTour}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-effect rounded-sm p-6 border border-white/10 shadow-lg mt-8 lg:mt-0"
            >
              <h3 className="font-serif text-xl text-gold font-medium tracking-wide mb-3">
                {tours[activeTour].title}
              </h3>
              <p className="text-xs text-luxury-ivory/70 leading-relaxed font-light mb-6">
                {tours[activeTour].description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-gold-light font-semibold transition-colors duration-300"
              >
                Book Private In-Person Visit
                <FaChevronRight size={10} />
              </a>
            </motion.div>
          </div>

          {/* Right Tour Display Window Column */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
              className={`relative flex-grow h-[400px] md:h-[500px] bg-luxury-black border border-white/10 rounded-sm overflow-hidden shadow-2xl ${
                activeTour === 'panorama' ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              {/* Virtual image window */}
              <motion.div
                key={activeTour}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full relative"
              >
                {activeTour === 'panorama' ? (
                  /* 360 Horizontal Panoramic Image container */
                  <div
                    className="absolute inset-y-0 w-[200%] h-full transition-transform duration-100 ease-out"
                    style={{
                      transform: `translateX(calc(-25% + ${dragOffset}px))`,
                      backgroundImage: `url(${tours.panorama.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                ) : (
                  /* Standard Tour image */
                  <img
                    src={tours[activeTour].image}
                    alt={tours[activeTour].title}
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>

              {/* 360 Interaction Indicator overlay */}
              {activeTour === 'panorama' && (
                <div className="absolute inset-0 bg-black/30 pointer-events-none flex flex-col items-center justify-center text-luxury-ivory text-center p-4">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-14 h-14 rounded-full bg-luxury-black/70 border border-gold flex items-center justify-center text-gold mb-3 shadow-lg"
                  >
                    <FaHandPointer size={20} />
                  </motion.div>
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-light drop-shadow-md">
                    Drag to Pan Left or Right
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

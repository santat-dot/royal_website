import { motion } from 'framer-motion';
import { FaCalendarCheck, FaPlay, FaEnvelope } from 'react-icons/fa';

export default function Hero() {
  // Statistics items
  const stats = [
    { value: "1000+", label: "Events Hosted" },
    { value: "500+", label: "Happy Families" },
    { value: "10+", label: "Years Experience" },
    { value: "50,000+", label: "Guests Served" },
  ];

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col justify-between items-center text-luxury-ivory overflow-hidden pt-28 pb-10">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source 
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0542d87e14c07ba82c48e84e5631776&profile_id=139&oauth2_token_id=57447761" 
            type="video/mp4" 
          />
        </video>
        {/* Luxury Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/90 via-luxury-black/70 to-luxury-black/95 z-1" />
      </div>

      {/* Floating Particles Effect (Pure CSS/JS lightweight) */}
      <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden opacity-30">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold/50"
            style={{
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="w-full max-w-7xl mx-auto px-6 z-10 flex-grow flex flex-col justify-center items-center text-center mt-10 md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="h-[1px] w-8 bg-gold" />
          <span className="text-xs uppercase tracking-[0.4em] text-gold font-semibold">Premium Luxury Banquet Hall</span>
          <span className="h-[1px] w-8 bg-gold" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif text-luxury-ivory font-light leading-tight tracking-wide uppercase max-w-4xl"
        >
          Where Dreams <br className="hidden sm:inline" />
          Become <span className="text-gold-gradient font-medium italic">Grand Celebrations</span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xs sm:text-sm md:text-base font-light tracking-[0.2em] text-luxury-ivory/80 uppercase mt-6 max-w-2xl leading-loose"
        >
          Luxury Wedding Venue &bull; Engagements &bull; Receptions &bull; Corporate Events &bull; Family Celebrations
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-10 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-widest rounded-sm hover:shadow-gold/20 hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
          >
            <FaCalendarCheck />
            Book Venue Visit
          </a>
          <a
            href="#video-experience"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-luxury-ivory font-semibold text-xs uppercase tracking-widest rounded-sm hover:bg-white/10 transition-colors duration-300 w-full sm:w-auto"
          >
            <FaPlay size={10} className="text-gold" />
            Watch Venue Tour
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-gold/40 text-gold font-semibold text-xs uppercase tracking-widest rounded-sm hover:border-gold hover:bg-gold/5 transition-all duration-300 w-full sm:w-auto"
          >
            <FaEnvelope />
            Contact Us
          </a>
        </motion.div>
      </div>

      {/* Floating Statistics Cards */}
      <div className="w-full max-w-7xl mx-auto px-6 z-10 mt-16 md:mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 + idx * 0.1 }}
              className="glass-effect rounded-sm p-4 md:p-6 text-center border-t-2 border-t-gold/50 shadow-lg relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
              <h3 className="text-2xl md:text-3xl font-serif text-gold font-bold tracking-wider mb-1">
                {stat.value}
              </h3>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-luxury-ivory/60 font-light">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

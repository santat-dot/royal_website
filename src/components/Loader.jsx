import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Small delay for smooth exit
          return 100;
        }
        // Increment progress naturally with small variations
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-luxury-black font-serif">
      <div className="relative flex flex-col items-center">
        {/* Animated Royal Mandala Logo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 mb-6 relative flex items-center justify-center"
        >
          {/* Circular Rings */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold/40"></div>
          <div className="absolute inset-2 rounded-full border border-gold/60"></div>
          <div className="absolute inset-4 rounded-full border-2 border-dashed border-gold/80"></div>
          {/* Inner Golden Flower */}
          <span className="text-gold text-4xl">⚜</span>
        </motion.div>

        {/* Text Fade-In */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-3xl text-gold tracking-[0.25em] font-light uppercase text-center"
        >
          Royal Celebration
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs text-luxury-ivory tracking-[0.4em] uppercase mt-2 text-center"
        >
          Mangalkaryalaya & Events
        </motion.p>

        {/* Progress Counter */}
        <div className="mt-8 flex flex-col items-center w-64">
          <div className="text-gold text-lg tracking-widest font-sans font-light mb-2">
            {progress}%
          </div>
          {/* Progress Bar Container */}
          <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-gold-gradient"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

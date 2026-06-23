import { motion } from 'framer-motion';
import * as Icons from 'react-icons/fa';
import { HIGHLIGHTS } from '../data/mockData';

export default function Highlights() {
  // Container variant
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-maroon/20 blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3"
          >
            Exquisite Features
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider"
          >
            Venue Highlights
          </motion.h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Highlights Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {HIGHLIGHTS.map((item) => {
            const IconComponent = Icons[item.icon] || Icons.FaAward;
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="glass-effect rounded-sm p-6 hover:border-gold/30 hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Thin top gold border */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-gold-gradient group-hover:w-full transition-all duration-500" />
                
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-sm bg-gold/5 flex items-center justify-center text-gold mb-5 border border-gold/10 group-hover:bg-gold-gradient group-hover:text-luxury-black transition-all duration-500">
                  <IconComponent size={20} />
                </div>

                <h3 className="font-serif text-lg text-gold font-medium mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

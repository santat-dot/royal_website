import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { FAQS } from '../data/mockData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Answers & Info</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* FAQ Accordion list */}
        <div className="flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass-effect rounded-sm overflow-hidden border border-white/5 transition-all duration-300"
              >
                {/* Accordion header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                >
                  <span className="flex items-start gap-4 pr-4">
                    <FaQuestionCircle className="text-gold mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-serif text-sm md:text-base text-luxury-ivory font-medium tracking-wide group-hover:text-gold transition-colors duration-300">
                      {faq.question}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gold text-xs flex-shrink-0"
                  >
                    <FaChevronDown />
                  </motion.span>
                </button>

                {/* Accordion content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-16 pb-6 pt-1 text-xs md:text-sm text-luxury-ivory/70 leading-relaxed font-light border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

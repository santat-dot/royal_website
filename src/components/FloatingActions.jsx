import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaInstagram, FaCalendarAlt, FaChevronUp } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const actions = [
    {
      id: 'whatsapp',
      icon: <FaWhatsapp size={20} />,
      href: 'https://wa.me/918788871313?text=Hi!%20I%20would%20like%20to%20inquire%20about%20booking%20the%20venue.',
      bg: 'bg-[#25D366]',
      text: 'WhatsApp Us',
      color: 'text-white',
    },
    {
      id: 'call',
      icon: <FaPhoneAlt size={16} />,
      href: 'tel:+918788871313',
      bg: 'bg-gold',
      text: 'Call Now',
      color: 'text-luxury-black',
    },
    {
      id: 'instagram',
      icon: <FaInstagram size={20} />,
      href: 'https://www.instagram.com/virat_manga_karyalay/',
      bg: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]',
      text: 'Instagram',
      color: 'text-white',
    },
    {
      id: 'book',
      icon: <FaCalendarAlt size={16} />,
      href: '#contact',
      bg: 'bg-maroon',
      text: 'Book Visit',
      color: 'text-gold-light',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Action Buttons */}
      {actions.map((act, index) => (
        <motion.a
          key={act.id}
          href={act.href}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg ${act.bg} ${act.color} group relative cursor-pointer`}
          target={act.id !== 'book' ? '_blank' : undefined}
          rel={act.id !== 'book' ? 'noopener noreferrer' : undefined}
          aria-label={act.text}
        >
          {act.icon}
          {/* Label Tooltip */}
          <span className="absolute right-14 bg-luxury-black/95 text-gold-light border border-gold/30 text-[10px] tracking-widest uppercase font-semibold px-3 py-1.5 rounded-sm opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md">
            {act.text}
          </span>
        </motion.a>
      ))}

      {/* Back To Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-luxury-darkGray border border-gold/40 text-gold shadow-lg hover:bg-gold hover:text-luxury-black transition-colors duration-300"
          aria-label="Back to top"
        >
          <FaChevronUp size={16} />
        </motion.button>
      )}
    </div>
  );
}

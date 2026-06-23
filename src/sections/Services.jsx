import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaArrowRight, FaAward } from 'react-icons/fa';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const servicesList = [
    {
      id: "weddings",
      title: "Royal Weddings",
      description: "Grand traditional or modern weddings set in breathtaking royal mandap designs.",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80",
      details: "Our flagship offering. We customize stage, mandap, and entryway setups. Includes standard high-fidelity audio systems, premium changing suites for bride and groom, concierge receptionists, and seamless coordination of host rituals.",
    },
    {
      id: "receptions",
      title: "Grand Receptions",
      description: "Celebrate your union in an atmosphere of glamour, complete with crystal lighting.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
      details: "High-end backdrop setup with dynamic stage spots, plush seating arrangements for the couple, premium guest seating, specialized photo zones, and curated multicuisine menus to delight your guests.",
    },
    {
      id: "engagements",
      title: "Engagement Ceremonies",
      description: "Intimate and classy ring exchanges featuring delicate floral rings and setups.",
      image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80",
      details: "Delicate backdrop theme designs, family seating layout, warm focus lighting, high-quality audio system for background instrumentals, and specialized premium dining arrangements.",
    },
    {
      id: "birthday",
      title: "Birthday Celebrations",
      description: "Celebrate milestone birthdays with vibrant thematic balloons and entertainment.",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80",
      details: "Fully customized theme designs (fairy tale, royal, neon, vintage), balloon arches, cake cutting setup, dedicated photography zone, live popcorn/cotton-candy stalls, and child-friendly buffet items.",
    },
    {
      id: "babyshower",
      title: "Baby Showers",
      description: "Traditional or modern baby showers featuring gorgeous floral swings and rituals.",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=600&q=80",
      details: "Custom decorated floral swing (Jhoola), traditional welcoming rituals support, colorful photography backdrops, customized seating for the mother-to-be, and high-end family lunch menus.",
    },
    {
      id: "corporate",
      title: "Corporate Events",
      description: "High-profile conferences, award ceremonies, and grand galas handled with absolute professionalism.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80",
      details: "High-resolution LED displays, professional audio setup with cordless mics, customizable theater or cluster seating layouts, VIP holding lounges, and customized lunch/tea spreads.",
    },
    {
      id: "conferences",
      title: "Conferences & Seminars",
      description: "Acoustically insulated halls featuring ultra-sharp projectors and high-speed Wi-Fi.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
      details: "Acoustically soundproofed banquet halls, high-speed dual internet lines, professional projection systems, whiteboard facilities, sound systems, and custom registration/reception counters.",
    },
    {
      id: "cultural",
      title: "Cultural Programs",
      description: "Grand traditional programs, musical nights, and classical dance performances.",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
      details: "Superb stage acoustics, intelligent concert stage lighting systems, massive backstage green rooms, seating capacity for 600+ guests, and audio console setup for professional sound engineering.",
    },
    {
      id: "gatherings",
      title: "Family Gatherings",
      description: "Warm, cozy, yet luxurious family dinners, get-togethers, and clan reunions.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
      details: "Warm seating arrangements, cozy ambient lighting, customized family table setups, personalized playlist setup, and highly custom heritage menus featuring traditional local items.",
    },
    {
      id: "anniversary",
      title: "Anniversary Events",
      description: "Toast to decades of love and milestones in an atmosphere of refined elegance.",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80",
      details: "Romantic floral and golden drapes decoration, champagne toast setup, candlelit dining style, live instrumental music, milestone photo timeline display, and premium buffet layouts.",
    }
  ];

  return (
    <section id="services" className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Our Specialties</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Premium Services
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => setSelectedService(service)}
              className="relative h-[280px] rounded-sm overflow-hidden cursor-pointer group shadow-lg"
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent z-10" />

              {/* Text content */}
              <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex flex-col justify-end h-full">
                <h3 className="font-serif text-base text-gold font-medium tracking-wide group-hover:text-gold-light transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[10px] text-luxury-ivory/70 line-clamp-2 mt-1 mb-3 font-light leading-normal transition-all duration-300 group-hover:opacity-100">
                  {service.description}
                </p>
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn More</span>
                  <FaArrowRight size={8} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal Component */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/80 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="glass-effect rounded-sm overflow-hidden max-w-2xl w-full border border-gold/30 shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-luxury-black/60 text-luxury-ivory hover:text-gold flex items-center justify-center border border-white/10 hover:border-gold/50 transition-colors"
                aria-label="Close modal"
              >
                <FaTimes size={12} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left image */}
                <div className="h-[250px] md:h-auto relative">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-luxury-black/80 to-transparent" />
                </div>

                {/* Right details */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2 text-gold">
                    <FaAward size={14} />
                    <span className="text-[10px] tracking-[0.3em] uppercase font-semibold">Exquisite Service</span>
                  </div>
                  <h3 className="font-serif text-2xl text-gold-gradient font-medium tracking-wide mb-4">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-luxury-ivory/80 leading-relaxed font-light mb-6">
                    {selectedService.details}
                  </p>
                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="inline-block text-center py-2.5 px-6 bg-gold-gradient text-luxury-black text-xs uppercase font-semibold tracking-widest rounded-sm hover:shadow-gold/20 hover:shadow-lg transition-all duration-300"
                  >
                    Inquire Booking
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

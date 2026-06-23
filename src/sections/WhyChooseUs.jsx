import { motion } from 'framer-motion';
import { FaUserTie, FaAward, FaPiggyBank, FaHotel, FaClipboardCheck, FaCogs } from 'react-icons/fa';

export default function WhyChooseUs() {
  const reasons = [
    {
      id: 1,
      title: "Experienced Team",
      description: "Our core planning team boasts over 10+ years of managing royal weddings, corporate award shows, and VIP banquets.",
      icon: <FaUserTie size={22} />,
    },
    {
      id: 2,
      title: "Luxury Decoration",
      description: "Exclusive partnerships with award-winning floral designers and light artists to transform your visions into reality.",
      icon: <FaAward size={22} />,
    },
    {
      id: 3,
      title: "Affordable Packages",
      description: "Transparent pricing without any hidden costs, complete with customization limits to fit diverse family requests.",
      icon: <FaPiggyBank size={22} />,
    },
    {
      id: 4,
      title: "Spacious Venue",
      description: "Featuring a huge 15,000 sq ft pillarless banquet hall, adjacent buffet lawn, and private VIP bride & groom changing suites.",
      icon: <FaHotel size={22} />,
    },
    {
      id: 5,
      title: "Complete Solutions",
      description: "We handle catering, floral decor, stage lights, sound systems, valets, permissions, host suites, and direct guest concierge.",
      icon: <FaClipboardCheck size={22} />,
    },
    {
      id: 6,
      title: "Professional Management",
      description: "A dedicated event supervisor on-ground to oversee operations and coordinate timings with host families flawlessly.",
      icon: <FaCogs size={22} />,
    }
  ];

  return (
    <section className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 w-[300px] h-[300px] rounded-full bg-maroon/5 blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Distinguished Choice</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Why Choose Us
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-effect rounded-sm p-8 hover:border-gold/30 hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Highlight bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold-gradient scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-sm bg-gold/5 flex items-center justify-center text-gold mb-6 border border-gold/10 group-hover:bg-gold-gradient group-hover:text-luxury-black transition-all duration-500">
                {reason.icon}
              </div>

              <h3 className="font-serif text-lg text-gold font-medium tracking-wide mb-3">
                {reason.title}
              </h3>
              <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

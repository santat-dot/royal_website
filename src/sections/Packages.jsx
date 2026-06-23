import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCrown, FaUsers, FaBirthdayCake, FaCamera, FaPalette, FaCalculator } from 'react-icons/fa';
import { PACKAGES } from '../data/mockData';

export default function Packages() {
  const [guestCount, setGuestCount] = useState(400);

  // Dynamic cost estimator based on guest size & packages
  const getSelectedPackage = () => {
    if (guestCount <= 300) return PACKAGES.find(p => p.id === 'silver');
    if (guestCount <= 600) return PACKAGES.find(p => p.id === 'gold');
    return PACKAGES.find(p => p.id === 'royal');
  };

  const selectedPkg = getSelectedPackage();

  // Price estimate math: base package price + guest food cost variation
  const getEstimatedPrice = () => {
    const pkg = selectedPkg;
    let basePrice = pkg.price;
    // Base capacities: Silver (250 Veg), Gold (500 Veg/NonVeg), Royal (800 Veg/NonVeg VVIP)
    const baseGuests = pkg.id === 'silver' ? 250 : pkg.id === 'gold' ? 500 : 800;
    const ratePerExtraGuest = pkg.id === 'silver' ? 800 : pkg.id === 'gold' ? 1200 : 1800;
    
    if (guestCount > baseGuests) {
      const extraGuests = guestCount - baseGuests;
      return basePrice + (extraGuests * ratePerExtraGuest);
    }
    return basePrice;
  };

  const estimatedPrice = getEstimatedPrice();

  return (
    <section id="packages" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Refined Offerings</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Event Packages
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {PACKAGES.map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`rounded-sm p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl transition-all duration-500 border ${
                pkg.popular
                  ? 'gold-glow bg-luxury-darkGray border-gold scale-100 lg:scale-[1.03]'
                  : 'bg-white/5 border-white/10 hover:border-gold/30'
              }`}
            >
              {/* Popular Tag */}
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-gold-gradient text-luxury-black text-[9px] uppercase tracking-widest font-extrabold px-5 py-2 rotate-45 translate-x-4 translate-y-3 flex items-center gap-1 shadow-md">
                  <FaCrown size={8} /> Popular
                </div>
              )}

              <div>
                <span className="text-[10px] text-gold uppercase tracking-[0.3em] font-semibold">
                  {pkg.id === 'silver' ? 'Classic Tier' : pkg.id === 'gold' ? 'Elite Tier' : 'VVIP Royal Tier'}
                </span>
                <h3 className="font-serif text-2xl text-luxury-ivory font-medium mt-2 tracking-wide">
                  {pkg.name}
                </h3>
                <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light mt-3 mb-6">
                  {pkg.description}
                </p>

                {/* Price Display */}
                <div className="border-t border-b border-white/10 py-5 mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl md:text-4xl font-serif text-gold-gradient font-bold">{pkg.priceStr}</span>
                    <span className="text-xs text-luxury-ivory/50 uppercase tracking-wider font-light">base package</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3.5 mb-8">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs text-luxury-ivory/80 font-light">
                      <FaCheckCircle className="text-gold mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA */}
              <a
                href="#contact"
                className={`w-full text-center py-4 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gold-gradient text-luxury-black hover:shadow-gold/20 hover:shadow-lg'
                    : 'bg-white/5 text-luxury-ivory border border-white/25 hover:border-gold hover:text-gold hover:bg-gold/5'
                }`}
              >
                Inquire For Booking
              </a>
            </motion.div>
          ))}
        </div>

        {/* Advanced Feature: Bespoke Estimate Calculator Slider */}
        <div className="glass-effect rounded-sm p-8 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle gold grid pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Slider Controls */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <div className="flex items-center gap-3 text-gold mb-3">
                <FaCalculator className="animate-pulse" />
                <span className="text-xs uppercase tracking-[0.3em] font-semibold">Interactive Pricing Planner</span>
              </div>
              <h3 className="font-serif text-2xl text-luxury-ivory uppercase tracking-wider mb-2">
                Estimate Your Celebration
              </h3>
              <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light mb-8 max-w-md">
                Drag the guest slider dynamically to see which luxury package accommodates your crowd and estimate total package cost.
              </p>

              {/* Slider Input */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline text-xs uppercase tracking-widest text-luxury-ivory/60 font-semibold mb-2">
                  <span>Guest Capacity</span>
                  <span className="text-gold text-lg font-serif font-bold">{guestCount} Guests</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-gold bg-white/10 h-[4px] rounded-full cursor-pointer appearance-none"
                />
                <div className="flex justify-between text-[10px] text-luxury-ivory/40 uppercase mt-1">
                  <span>100 Guests</span>
                  <span>500 Guests</span>
                  <span>1000+ Guests</span>
                </div>
              </div>
            </div>

            {/* Price Output Display Card */}
            <div className="w-full lg:w-5/12 bg-luxury-darker/60 border border-gold/30 rounded-sm p-6 flex flex-col justify-between">
              <div>
                <span className="text-[9px] bg-gold/15 text-gold border border-gold/30 px-3 py-1.5 rounded-full font-semibold uppercase tracking-widest inline-block mb-4">
                  Recommended Package
                </span>
                <h4 className="font-serif text-xl text-gold-gradient font-medium tracking-wide mb-1 uppercase">
                  {selectedPkg.name}
                </h4>
                <p className="text-[11px] text-luxury-ivory/60 font-light italic mb-6">
                  Recommended capacity: {selectedPkg.details.capacity}
                </p>

                {/* Estimate details list */}
                <div className="grid grid-cols-2 gap-4 text-xs font-light text-luxury-ivory/70 border-b border-white/5 pb-4 mb-6">
                  <span className="flex items-center gap-2"><FaUsers size={12} className="text-gold/60" /> {selectedPkg.details.capacity}</span>
                  <span className="flex items-center gap-2"><FaBirthdayCake size={12} className="text-gold/60" /> {selectedPkg.details.cater}</span>
                  <span className="flex items-center gap-2"><FaPalette size={12} className="text-gold/60" /> Custom Themes</span>
                  <span className="flex items-center gap-2"><FaCamera size={12} className="text-gold/60" /> {selectedPkg.details.support}</span>
                </div>
              </div>

              {/* Total Estimated Cost */}
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-xs uppercase tracking-widest text-luxury-ivory/60">Estimated Total:</span>
                <span className="text-2xl md:text-3xl font-serif text-gold-gradient font-bold">
                  ₹{estimatedPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[9px] text-luxury-ivory/40 font-light italic leading-normal mb-4">
                *Estimated cost based on standard catering menu and decor configurations. Taxes additional.
              </p>
              <a
                href="#contact"
                className="w-full text-center py-3 bg-gold-gradient text-luxury-black text-xs font-semibold uppercase tracking-widest rounded-sm hover:shadow-lg transition-shadow duration-300"
              >
                Inquire For This Estimate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

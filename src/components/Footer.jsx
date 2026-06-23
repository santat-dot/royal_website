import { FaFacebookF, FaInstagram, FaYoutube, FaPinterestP, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Photo Gallery', href: '#gallery' },
    { name: 'Virtual Tour', href: '#virtual-tour' },
    { name: 'Packages', href: '#packages' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  const services = [
    { name: 'Royal Weddings', href: '#services' },
    { name: 'Grand Receptions', href: '#services' },
    { name: 'Ring Engagements', href: '#services' },
    { name: 'Corporate Banquets', href: '#services' },
    { name: 'Baby Showers', href: '#services' },
    { name: 'Milestone Birthdays', href: '#services' },
  ];

  return (
    <footer className="bg-luxury-black border-t border-white/10 text-luxury-ivory/80 font-sans pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* About column */}
        <div className="flex flex-col gap-4">
          <a href="#home" className="flex items-center gap-2 font-serif text-2xl text-gold-gradient tracking-widest font-light">
            <span className="text-gold text-2xl">⚜</span>
            <div className="flex flex-col">
              <span className="leading-tight uppercase font-medium">Royal</span>
              <span className="text-[9px] tracking-[0.3em] text-luxury-ivory/60 font-sans uppercase -mt-0.5">Celebrations</span>
            </div>
          </a>
          <p className="text-xs leading-relaxed text-luxury-ivory/60 mt-2 font-light">
            A premium luxury banquet venue and complete wedding planning destination. We design and deliver spectacular celebrations where dreams become royal reality.
          </p>
          <div className="flex items-center gap-4 mt-2">
            {[
              { icon: <FaFacebookF />, href: '#' },
              { icon: <FaInstagram />, href: 'https://instagram.com/royalcelebrations' },
              { icon: <FaYoutube />, href: '#' },
              { icon: <FaPinterestP />, href: '#' },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-xs text-luxury-ivory/60 hover:border-gold hover:text-gold transition-colors duration-300"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold font-semibold">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-2 mt-1">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-xs text-luxury-ivory/60 hover:text-gold hover:translate-x-1 inline-block transition-all duration-300 font-light"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold font-semibold">Services</h3>
          <ul className="flex flex-col gap-2 mt-1">
            {services.map((srv) => (
              <li key={srv.name}>
                <a
                  href={srv.href}
                  className="text-xs text-luxury-ivory/60 hover:text-gold hover:translate-x-1 inline-block transition-all duration-300 font-light"
                >
                  {srv.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-sm uppercase tracking-[0.25em] text-gold font-semibold">Contact Details</h3>
          <ul className="flex flex-col gap-3 mt-1 text-xs">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-gold mt-0.5 flex-shrink-0" />
              <span className="text-luxury-ivory/60 leading-normal font-light">
                Royal Celebrations Enclave, Senapati Bapat Road, Shivajinagar, Pune, Maharashtra 411016
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-gold flex-shrink-0" />
              <a href="tel:+919876543210" className="text-luxury-ivory/60 hover:text-gold font-light">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-gold flex-shrink-0" />
              <a href="mailto:info@royalcelebrations.com" className="text-luxury-ivory/60 hover:text-gold font-light">
                info@royalcelebrations.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <FaClock className="text-gold mt-0.5 flex-shrink-0" />
              <span className="text-luxury-ivory/60 font-light leading-normal">
                Mon - Sun: 9:00 AM - 9:00 PM
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-luxury-ivory/40">
        <p>&copy; {new Date().getFullYear()} Royal Celebrations Mangalkaryalaya. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

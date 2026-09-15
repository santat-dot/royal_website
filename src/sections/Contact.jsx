import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaCalendarAlt, FaEnvelopeOpenText, FaTimes } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: 'Wedding',
    guests: '300',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  // Pre-fill date from URL query parameter (if redirecting from Calendar page)
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    const dateParam = params.get('date');
    if (dateParam) {
      setFormData(prev => ({ ...prev, eventDate: dateParam }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingDetails = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      eventDate: formData.eventDate,
      eventType: formData.eventType,
      guests: formData.guests,
      message: formData.message.trim() || 'No extra requirements mentioned.'
    };

    const whatsappMessage = [
      'Hello Virat MangalKaryalaya,',
      '',
      'I would like to book a venue visit / inquiry.',
      `Name: ${bookingDetails.name}`,
      `Email: ${bookingDetails.email}`,
      `Phone: ${bookingDetails.phone}`,
      `Event Date: ${bookingDetails.eventDate}`,
      `Event Type: ${bookingDetails.eventType}`,
      `Estimated Guests: ${bookingDetails.guests}`,
      `Requirements: ${bookingDetails.message}`,
      '',
      'Please contact me with available slots and venue details.'
    ].join('\n');

    const whatsappUrl = `https://wa.me/918788871313?text=${encodeURIComponent(whatsappMessage)}`;

    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      window.location.href = whatsappUrl;
    }

    setShowSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventDate: '',
      eventType: 'Wedding',
      guests: '300',
      message: ''
    });
  };

  return (
    <section id="contact" className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Begin Planning</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Inquire Venue Visit
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-2xl text-gold-gradient font-medium tracking-wide mb-2 uppercase">
                Contact details
              </h3>
              <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light mb-4 max-w-sm">
                Get in touch with our event producers. We will walk you through customized packages, decorations, and schedule a private venue walkthrough.
              </p>

              {/* Detail Items list */}
              <div className="flex flex-col gap-5">
                {[
                  {
                    icon: <FaPhoneAlt />,
                    title: "Call Now",
                    detail: "+91 8788871313",
                    href: "tel:+918788871313",
                  },
                  {
                    icon: <FaWhatsapp />,
                    title: "WhatsApp Chat",
                    detail: "Connect on WhatsApp",
                    href: "https://wa.me/918788871313",
                  },
                  {
                    icon: <FaMapMarkerAlt />,
                    title: "Venue Address",
                    detail: "Gadge Baba chauk, Bhakti Marg, Visthapit Nagar, Pandharpur, Maharashtra 413304",
                    href: "https://maps.google.com/?q=Gadge+Baba+chauk+Bhakti+Marg+Visthapit+Nagar+Pandharpur+Maharashtra+413304",
                  },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="flex items-center gap-4 group p-4 bg-white/5 border border-white/5 hover:border-gold/30 hover:bg-white/10 transition-all duration-300 rounded-sm"
                  >
                    <div className="w-10 h-10 rounded-sm bg-gold/5 flex items-center justify-center text-gold border border-gold/15 group-hover:bg-gold-gradient group-hover:text-luxury-black transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">
                        {item.title}
                      </h4>
                      <p className="text-xs font-semibold text-luxury-ivory mt-0.5 group-hover:text-gold transition-colors font-sans">
                        {item.detail}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Styled Google Maps iframe */}
            <div className="h-[220px] rounded-sm overflow-hidden border border-white/10 mt-8 relative group shadow-lg">
              <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps?q=Gadge%20Baba%20Chauk%2C%20Bhakti%20Marg%2C%20Visthapit%20Nagar%2C%20Pandharpur%2C%20Maharashtra%20413304&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
                allowFullScreen=""
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gold/5 pointer-events-none group-hover:opacity-0 transition-opacity duration-500" />
            </div>
          </div>

          {/* Right inquiry form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-effect rounded-sm p-6 md:p-10 border border-white/10 shadow-2xl flex flex-col gap-6"
            >
              <h3 className="font-serif text-2xl text-gold-gradient font-medium tracking-wide uppercase">
                Send Inquiry Form
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your mobile number"
                    className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>
                {/* Event Date */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="eventDate" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Event Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      required
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans appearance-none"
                    />
                    <FaCalendarAlt className="absolute right-4 top-[15px] text-gold pointer-events-none text-xs" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Event Type */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="eventType" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Event Type</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans"
                  >
                    <option value="Wedding">Royal Wedding</option>
                    <option value="Reception">Grand Reception</option>
                    <option value="Engagement">Engagement Ceremony</option>
                    <option value="Birthday">Milestone Birthday</option>
                    <option value="Corporate">Corporate Gala</option>
                    <option value="BabyShower">Baby Shower</option>
                  </select>
                </div>
                {/* Guests count */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="guests" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Estimated Guests</label>
                  <input
                    type="number"
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    min="50"
                    max="2000"
                    className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 font-bold">Personal Message / Requirements</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your theme wishes, catering requirements or questions..."
                  className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 text-xs text-luxury-ivory focus:outline-none focus:border-gold transition-colors font-sans resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full text-center py-4 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-widest rounded-sm hover:shadow-gold/20 hover:shadow-lg transition-all duration-300"
              >
                Submit Booking Request
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/90 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="glass-effect max-w-md w-full border border-gold/30 rounded-sm p-8 text-center relative shadow-2xl"
            >
              <button
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-luxury-ivory/60 hover:text-gold transition-colors"
                aria-label="Close success modal"
              >
                <FaTimes size={14} />
              </button>

              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold mx-auto mb-6">
                <FaEnvelopeOpenText size={24} />
              </div>

              <h3 className="font-serif text-2xl text-gold-gradient font-medium tracking-wide uppercase mb-3">
                Inquiry Received
              </h3>
              <p className="text-xs text-luxury-ivory/80 leading-relaxed font-light mb-6">
                Thank you for choosing Virat MangalKaryalaya. Your wedding visit request has been logged. Our Senior Event Coordinator will contact you within 24 hours to schedule the tour.
              </p>

              <button
                onClick={() => setShowSuccess(false)}
                className="px-8 py-3 bg-gold-gradient text-luxury-black text-xs font-semibold uppercase tracking-widest rounded-sm shadow-md"
              >
                Close Window
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

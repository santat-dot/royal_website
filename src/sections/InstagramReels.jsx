import { motion } from 'framer-motion';
import { FaInstagram } from 'react-icons/fa';

export default function InstagramReels() {
  const instagramProfileUrl = 'https://www.instagram.com/virat_manga_karyalay/';
  const instagramEmbedUrl = 'https://www.instagram.com/virat_manga_karyalay/embed';

  return (
    <section className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3 text-gold">
            <FaInstagram size={16} />
            <span className="text-xs uppercase tracking-[0.35em] font-medium">Social Showcase</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Latest on Instagram
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-2xl"
        >
          <iframe
            src={instagramEmbedUrl}
            title="Virat MangalKaryalaya Instagram profile"
            className="w-full h-[700px] border-0 bg-luxury-black"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-gold-light text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
          >
            <FaInstagram />
            View Full Profile
          </a>
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-gradient text-luxury-black text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm shadow-md hover:shadow-gold/20"
          >
            Follow @virat_manga_karyalay
          </a>
        </div>
      </div>
    </section>
  );
}

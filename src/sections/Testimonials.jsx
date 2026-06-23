import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import ReactPlayer from 'react-player';
import { FaStar, FaQuoteRight, FaPlay, FaTimes } from 'react-icons/fa';
import { TESTIMONIALS } from '../data/mockData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function Testimonials() {
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <section id="testimonials" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Host Perspectives</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Client Testimonials
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          className="testimonials-swiper"
        >
          {TESTIMONIALS.map((review) => (
            <SwiperSlide key={review.id} className="h-full">
              <div className="glass-effect rounded-sm p-8 border border-white/5 shadow-2xl relative h-[380px] flex flex-col justify-between group select-none">
                {/* Quote Icon */}
                <div className="absolute top-6 right-8 text-gold/10 group-hover:text-gold/25 transition-colors duration-300">
                  <FaQuoteRight size={48} />
                </div>

                <div>
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(review.rating)].map((_, idx) => (
                      <FaStar key={idx} className="text-gold text-xs" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs md:text-sm text-luxury-ivory/80 leading-loose font-light italic mb-6">
                    "{review.quote}"
                  </p>
                </div>

                {/* Couple profile card info */}
                <div className="flex items-center justify-between border-t border-white/5 pt-5 mt-auto">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full border border-gold/40 object-cover"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-serif text-sm text-gold font-medium tracking-wide">
                        {review.name}
                      </h4>
                      <p className="text-[10px] uppercase tracking-widest text-luxury-ivory/50 mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>

                  {/* Video review button */}
                  {review.video && (
                    <button
                      onClick={() => setPlayingVideo(review.video)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 hover:bg-gold/20 text-gold text-[10px] uppercase tracking-widest font-semibold border border-gold/30 rounded-full transition-all duration-300"
                    >
                      <FaPlay size={8} />
                      Video Quote
                    </button>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/95 p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-3xl aspect-video rounded-sm overflow-hidden bg-black border border-gold/30 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setPlayingVideo(null)}
                className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-luxury-black/60 text-luxury-ivory hover:text-gold flex items-center justify-center border border-white/10 hover:border-gold/50 transition-colors"
                aria-label="Close review video player"
              >
                <FaTimes size={12} />
              </button>

              <ReactPlayer
                url={playingVideo}
                controls
                playing
                width="100%"
                height="100%"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

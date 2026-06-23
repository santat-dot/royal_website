import { motion } from 'framer-motion';
import { FaInstagram, FaHeart, FaComment, FaPlay } from 'react-icons/fa';

export default function InstagramReels() {
  const reelsList = [
    {
      id: 1,
      title: "The grand entrance of our royal couple Aniket & Shalini! ✨ Sparkler walkway magic.",
      likes: "14.2k",
      comments: "342",
      videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0542d87e14c07ba82c48e84e5631776&profile_id=139&oauth2_token_id=57447761",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      title: "Crystal chandelier setups and royal golden themes. Setting the mood for receptions.",
      likes: "8.9k",
      comments: "156",
      videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=784e27f67823f666f44d85287f34c2275db0c6ff&profile_id=139&oauth2_token_id=57447761",
      thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      title: "Dessert highlights by our 5-star in-house catering chefs! Gourmet indulgence. 🧁",
      likes: "21.5k",
      comments: "782",
      videoUrl: "https://player.vimeo.com/external/384761655.sd.mp4?s=82c2a0487532d16f4cf30ec3ff12bdcd55d28b1c&profile_id=139&oauth2_token_id=57447761",
      thumbnail: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      title: "The details that matter. Custom hand-crafted mandap ceiling drapes and orchids.",
      likes: "12.4k",
      comments: "210",
      videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0542d87e14c07ba82c48e84e5631776&profile_id=139&oauth2_token_id=57447761",
      thumbnail: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=400&q=80",
    }
  ];

  return (
    <section className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3 text-gold">
            <FaInstagram size={16} />
            <span className="text-xs uppercase tracking-[0.35em] font-medium">Social Showcase</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Trending Instagram Reels
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reelsList.map((reel, idx) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative aspect-[9/16] rounded-xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer"
            >
              {/* HTML Video tag with autoplay/loop/muted on hover */}
              <video
                src={reel.videoUrl}
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                poster={reel.thumbnail}
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />

              {/* Hover overlay stats */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-between p-6">
                {/* Top header - Instagram tag */}
                <div className="flex justify-between items-center text-white/90 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full border border-gold bg-luxury-black flex items-center justify-center text-[10px] text-gold font-bold">⚜</div>
                    <span className="font-semibold text-[10px] tracking-wider">@royalcelebrations</span>
                  </div>
                  <FaInstagram size={16} className="text-gold" />
                </div>

                {/* Center play icon mockup */}
                <div className="self-center w-12 h-12 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 pointer-events-none">
                  <FaPlay size={14} className="ml-1" />
                </div>

                {/* Bottom title & stats */}
                <div className="flex flex-col gap-3">
                  <p className="text-[11px] text-white/90 leading-relaxed font-light line-clamp-2">
                    {reel.title}
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-gold-light mt-1">
                    <span className="flex items-center gap-1">
                      <FaHeart />
                      {reel.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaComment />
                      {reel.comments}
                    </span>
                  </div>
                </div>
              </div>

              {/* Default non-hover state info */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-luxury-black to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300 z-5 flex items-center justify-between">
                <span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Hover to Play</span>
                <FaInstagram className="text-gold/80" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View on instagram CTA button */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com/royalcelebrations"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-gold-light text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
          >
            <FaInstagram />
            Follow @royalcelebrations
          </a>
        </div>
      </div>
    </section>
  );
}

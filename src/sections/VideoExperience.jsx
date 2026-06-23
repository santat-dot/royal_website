import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactPlayer from 'react-player';
import { FaPlay, FaTimes, FaFilter, FaCompass } from 'react-icons/fa';
import { VIDEOS } from '../data/mockData';

export default function VideoExperience() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [playingVideo, setPlayingVideo] = useState(null);

  const categories = ['All', 'Wedding Highlights', 'Reception Highlights', 'Couple Entries', 'Decoration Videos', 'Venue Walkthrough', 'Promotional Videos'];

  const filteredVideos = activeCategory === 'All'
    ? VIDEOS
    : VIDEOS.filter(video => video.category === activeCategory);

  // Netflix-style featured video (First video in the array)
  const featuredVideo = VIDEOS[0];

  return (
    <section id="video-experience" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-maroon/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Cinematic Showcase</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Video Experience Center
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Netflix Hero Billboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[350px] md:h-[480px] rounded-sm overflow-hidden mb-12 shadow-2xl border border-white/5 group"
        >
          {/* Cover image */}
          <img
            src={featuredVideo.thumbnail}
            alt={featuredVideo.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/90 via-luxury-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />

          {/* Billboard Content */}
          <div className="absolute inset-y-0 left-0 p-8 md:p-12 z-20 flex flex-col justify-center max-w-xl">
            <div className="flex items-center gap-2 mb-3 text-gold">
              <FaCompass size={14} className="animate-spin-slow" />
              <span className="text-[10px] tracking-[0.3em] uppercase font-semibold">Featured Highlights</span>
            </div>
            <h3 className="font-serif text-2xl md:text-4xl text-luxury-ivory font-medium tracking-wide mb-4 uppercase">
              {featuredVideo.title}
            </h3>
            <p className="text-xs text-luxury-ivory/60 tracking-widest uppercase mb-6 font-light">
              Category: {featuredVideo.category}
            </p>
            <div>
              <button
                onClick={() => setPlayingVideo(featuredVideo)}
                className="flex items-center gap-3 px-8 py-3.5 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-widest rounded-sm hover:shadow-gold/20 hover:shadow-xl transition-all duration-300"
              >
                <FaPlay size={10} />
                Play Highlights
              </button>
            </div>
          </div>
        </motion.div>

        {/* Category Filters (Netflix style rows) */}
        <div className="flex items-center gap-3 overflow-x-auto pb-6 scrollbar-thin border-b border-white/10 mb-10">
          <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-wider mr-4">
            <FaFilter size={10} />
            <span>Filter:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-gold text-luxury-black font-medium'
                  : 'bg-white/5 text-luxury-ivory/60 hover:bg-white/10 hover:text-luxury-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video) => (
              <motion.div
                layout
                key={video.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setPlayingVideo(video)}
                className="glass-effect rounded-sm overflow-hidden cursor-pointer group shadow-lg border border-white/5 relative h-[220px]"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-luxury-black/50 group-hover:bg-luxury-black/60 flex items-center justify-center transition-colors">
                  <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-luxury-black/40 text-gold group-hover:scale-110 group-hover:border-gold transition-all duration-300">
                    <FaPlay size={12} className="ml-1" />
                  </div>
                </div>
                {/* Bottom title banner */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-luxury-black via-luxury-black/90 to-transparent">
                  <span className="text-[9px] text-gold uppercase tracking-widest font-semibold">{video.category}</span>
                  <h4 className="text-xs text-luxury-ivory font-medium tracking-wide mt-1 truncate group-hover:text-gold transition-colors duration-300">
                    {video.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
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
              className="relative w-full max-w-4xl aspect-video rounded-sm overflow-hidden bg-black border border-gold/30 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setPlayingVideo(null)}
                className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-luxury-black/60 text-luxury-ivory hover:text-gold flex items-center justify-center border border-white/10 hover:border-gold/50 transition-colors"
                aria-label="Close video player"
              >
                <FaTimes size={12} />
              </button>

              <ReactPlayer
                url={playingVideo.url}
                controls
                playing
                width="100%"
                height="100%"
                config={{
                  youtube: {
                    playerVars: { showinfo: 0, rel: 0, autoplay: 1 }
                  }
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

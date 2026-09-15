import { useState } from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '../data/mockData';

export default function About() {
  const [activeTab, setActiveTab] = useState('story'); // story, founder, mission

  const tabs = {
    story: {
      title: "Our Story",
      subtitle: "Crafting Fairytales Since 2015",
      content: "Virat MangalKaryalaya was born out of a desire to create a sanctuary of luxury and memory-making. What began as a simple banquet structure has evolved into a premier hospitality venue, known for its royal grandeur and impeccable design. We handle each celebration not as an event, but as a treasured chapter in our clients' lives, ensuring that every detail is executed with absolute precision, sophistication, and care.",
    },
    founder: {
      title: "Founder's Vision",
      subtitle: "A Note from Rajvardhan Patil",
      content: "\"A wedding is not just a ceremony; it is a union of families and a legacy of love. We created Virat MangalKaryalaya with a singular focus: to elevate hospitality to an art form. Every chandelier, every floral arch, and every culinary recipe is curated to represent the highest order of quality, ensuring our hosts stand proud and their guests leave thoroughly enchanted.\"",
    },
    mission: {
      title: "Mission & Vision",
      subtitle: "Excellence in Celebration",
      content: "Our mission is to lead the luxury hospitality landscape by blending traditional Indian heritage with contemporary five-star standards. We envision a space where stress is entirely removed from hosting, replaced by pure joy and opulence. We commit to environmental sustainability, ethical catering, and giving back to the community that trusts us with their most precious moments.",
    }
  };

  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] rounded-full bg-gold/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Our Legacy</p>
            <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider mb-6">
              Storytelling of <span className="text-gold-gradient font-semibold">Grandeur</span>
            </h2>
            <div className="w-16 h-[1px] bg-gold mb-8" />

            {/* Tab navigation */}
            <div className="flex gap-4 border-b border-white/10 pb-4 mb-6">
              {Object.keys(tabs).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`text-xs uppercase tracking-widest font-semibold pb-2 transition-all duration-300 relative ${
                    activeTab === tabKey ? 'text-gold' : 'text-luxury-ivory/50 hover:text-luxury-ivory'
                  }`}
                >
                  {tabs[tabKey].title}
                  {activeTab === tabKey && (
                    <motion.div
                      layoutId="activeAboutTab"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-gradient"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-h-[200px]"
            >
              <h3 className="text-lg font-serif text-gold-light italic mb-3">
                {tabs[activeTab].subtitle}
              </h3>
              <p className="text-sm text-luxury-ivory/75 font-light leading-loose">
                {tabs[activeTab].content}
              </p>
            </motion.div>
          </div>

          {/* Right Collage Column */}
          <div className="lg:col-span-5 relative h-[450px] md:h-[500px]">
            {/* Collage image 1 */}
            <div className="absolute top-0 right-10 w-3/4 h-[300px] rounded-sm overflow-hidden shadow-2xl border border-white/5 z-10 hover:z-20 transition-all duration-500 hover:scale-[1.03]">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                alt="Mandap Setup"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Collage image 2 */}
            <div className="absolute bottom-10 left-0 w-3/5 h-[220px] rounded-sm overflow-hidden shadow-2xl border border-white/5 z-20 hover:z-30 transition-all duration-500 hover:scale-[1.03]">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
                alt="Bride"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Collage image 3 */}
            <div className="absolute bottom-0 right-0 w-1/2 h-[160px] rounded-sm overflow-hidden shadow-2xl border border-white/5 z-10 hover:z-30 transition-all duration-500 hover:scale-[1.03]">
              <img
                src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=600&q=80"
                alt="Celebration dinner"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Timeline Timeline */}
        <div className="border-t border-white/10 pt-16">
          <div className="text-center mb-16">
            <h3 className="font-serif text-2xl uppercase tracking-widest text-gold font-medium mb-2">Our Journey</h3>
            <p className="text-xs uppercase tracking-widest text-luxury-ivory/50">Key Milestones & Achievements</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Timeline connection line */}
            <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10" />

            {TIMELINE.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Year Marker */}
                <div className="w-14 h-14 rounded-full border border-gold/30 bg-luxury-darkGray flex items-center justify-center text-gold font-bold font-serif text-lg shadow-lg group-hover:border-gold group-hover:bg-gold group-hover:text-luxury-black transition-all duration-500">
                  {step.year}
                </div>
                <h4 className="font-serif text-base text-luxury-ivory font-medium mt-6 mb-2 tracking-wide group-hover:text-gold transition-colors duration-300">
                  {step.title}
                </h4>
                <p className="text-xs text-luxury-ivory/60 leading-relaxed font-light px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

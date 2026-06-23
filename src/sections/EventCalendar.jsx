import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaCheck, FaLock, FaCalendarCheck } from 'react-icons/fa';

export default function EventCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);

  // Month configurations
  const monthName = "November 2026";
  const daysInMonth = 30;
  const startDayOffset = 6; // Starts on Saturday (0 = Sun, 1 = Mon, ..., 6 = Sat)

  // Hardcoded reserved dates (popular wedding days)
  const reservedDates = [1, 7, 8, 14, 15, 21, 22, 28, 29];

  const handleDateClick = (day) => {
    if (reservedDates.includes(day)) return; // Locked
    setSelectedDate(day);
  };

  const getDayStatus = (day) => {
    if (reservedDates.includes(day)) return 'reserved';
    if (selectedDate === day) return 'selected';
    return 'available';
  };

  // Generate calendar days
  const calendarCells = [];
  // Fill initial offset empty cells
  for (let i = 0; i < startDayOffset; i++) {
    calendarCells.push(null);
  }
  // Fill day cells
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <section id="calendar" className="py-24 bg-luxury-darker relative overflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute right-0 bottom-1/4 w-[300px] h-[300px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">Live Availability</p>
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-ivory uppercase tracking-wider">
            Event Calendar
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Calendar Display Card Column */}
          <div className="lg:col-span-8 glass-effect rounded-sm p-6 md:p-8 border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
              <h3 className="font-serif text-xl text-gold-gradient font-medium tracking-wide uppercase">
                {monthName}
              </h3>
              <div className="flex gap-4 text-xs font-light">
                <span className="flex items-center gap-1.5 text-luxury-ivory/60">
                  <span className="w-3 h-3 rounded-full bg-white/5 border border-white/10 inline-block" />
                  Available
                </span>
                <span className="flex items-center gap-1.5 text-maroon-light">
                  <span className="w-3 h-3 rounded-full bg-maroon/60 border border-maroon/30 inline-block" />
                  Reserved
                </span>
              </div>
            </div>

            {/* Weekdays row */}
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] uppercase tracking-widest text-luxury-ivory/40 font-semibold mb-4">
              {weekdays.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            {/* Calendar Days grid */}
            <div className="grid grid-cols-7 gap-2">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="aspect-square" />;
                }

                const status = getDayStatus(day);

                return (
                  <button
                    key={`day-${day}`}
                    onClick={() => handleDateClick(day)}
                    disabled={status === 'reserved'}
                    className={`aspect-square rounded-sm text-xs font-semibold flex flex-col items-center justify-between p-2 transition-all duration-300 relative ${
                      status === 'reserved'
                        ? 'bg-maroon/20 border border-maroon/40 text-maroon-light/60 cursor-not-allowed'
                        : status === 'selected'
                        ? 'bg-gold-gradient text-luxury-black border-gold shadow-lg shadow-gold/20 scale-[1.03]'
                        : 'bg-white/5 border border-white/5 text-luxury-ivory/80 hover:border-gold/50 hover:bg-gold/5'
                    }`}
                  >
                    <span className="self-start">{day}</span>
                    <span className="mt-auto">
                      {status === 'reserved' ? (
                        <FaLock size={8} />
                      ) : status === 'selected' ? (
                        <FaCheck size={8} />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inquiry / Booking CTA Details Column */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex-grow bg-luxury-black/60 border border-white/10 rounded-sm p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div>
                <div className="flex items-center gap-2 text-gold mb-3">
                  <FaCalendarCheck />
                  <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">Select Celebration Date</span>
                </div>
                <h3 className="font-serif text-xl text-luxury-ivory uppercase tracking-wider mb-6">
                  Check Inquiries
                </h3>

                <AnimatePresence mode="wait">
                  {selectedDate ? (
                    <motion.div
                      key="selected"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="border border-gold/30 bg-gold/5 rounded-sm p-6 text-center"
                    >
                      <span className="text-[10px] text-gold uppercase tracking-widest font-semibold block mb-1">
                        Selected Date
                      </span>
                      <h4 className="font-serif text-2xl text-gold-gradient font-bold tracking-wide">
                        {selectedDate} November 2026
                      </h4>
                      <p className="text-[11px] text-gold-light font-light mt-2 italic">
                        ⚜ Date is Available to Book
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border border-white/5 bg-white/5 rounded-sm p-6 text-center py-10"
                    >
                      <FaCalendarAlt size={28} className="text-luxury-ivory/20 mx-auto mb-3" />
                      <p className="text-xs text-luxury-ivory/50 font-light leading-relaxed">
                        Please select an available date on the calendar to proceed with a booking inquiry.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action buttons */}
              <div className="mt-8">
                {selectedDate ? (
                  <a
                    href={`#contact?date=2026-11-${String(selectedDate).padStart(2, '0')}`}
                    className="w-full text-center py-4 bg-gold-gradient text-luxury-black text-xs font-semibold uppercase tracking-widest rounded-sm block shadow-lg hover:shadow-gold/10 transition-shadow duration-300"
                  >
                    Book This Date Visit
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full text-center py-4 bg-white/5 text-luxury-ivory/30 text-xs font-semibold uppercase tracking-widest rounded-sm cursor-not-allowed border border-white/5"
                  >
                    Select Available Date
                  </button>
                )}
                <a
                  href="#contact"
                  className="w-full text-center py-3 text-gold text-[10px] uppercase tracking-widest font-semibold mt-4 block hover:text-gold-light transition-colors"
                >
                  Or General Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Clock, MapPin } from "lucide-react";
import { useBooking } from "@/lib/booking-context";

const otherRoutes = [
  { from: "Bangalore", to: "Kochi", duration: "10h 30m" },
  { from: "Chennai", to: "Coimbatore", duration: "8h 15m" },
  { from: "Hyderabad", to: "Mumbai", duration: "14h 00m" },
  { from: "Delhi", to: "Jaipur", duration: "5h 30m" },
  { from: "Pune", to: "Goa", duration: "11h 45m" },
  { from: "Mysore", to: "Bangalore", duration: "3h 15m" },
];

const upcomingRoutes = [
  { from: "Ahmedabad", to: "Rajkot", duration: "4h 30m" },
  { from: "Vijayawada", to: "Vizag", duration: "7h 00m" },
  { from: "Mangalore", to: "Bangalore", duration: "8h 00m" },
];

const routeCardDirections = [
  { x: -30, y: 0 }, { x: 0, y: -30 }, { x: 30, y: 0 },
  { x: -30, y: 0 }, { x: 0, y: 30 }, { x: 30, y: 0 },
];

export function Routes() {
  const { selectRoute } = useBooking();

  return (
    <section id="routes" className="py-20 bg-gradient-to-b from-[#F5F2EC] to-[#EAE6DF] scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            Popular <span className="text-gradient-gold-light italic font-semibold">Routes</span>
          </h2>
          <p className="text-[#626762] text-lg max-w-xl mx-auto">
            Connecting India's most loved destinations with luxury on wheels
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        {/* Featured Route Card (clickable to pre-fill booking bar) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.25 }}
          className="mb-10 relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#D9B77A]/25 via-[#D9B77A]/10 to-transparent rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <button
            type="button"
            onClick={() => selectRoute("Madikeri", "Coimbatore")}
            aria-label="Select featured route from Madikeri to Coimbatore"
            className="w-full text-left relative bg-[#101F1C] border border-[#34433D] hover:border-[#D9B77A]/60 rounded-3xl p-6 md:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(235,211,165,0.12),0_20px_50px_-14px_rgba(12,23,21,0.45)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B77A]"
          >
            <div className="inline-flex items-center gap-2 text-[#EBD3A5] text-[11px] font-medium uppercase tracking-[0.22em] mb-5">
              <Sparkles className="text-[#D9B77A]" size={13} />
              <span>Featured Route</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div className="flex-1">
                <div className="flex md:hidden flex-col gap-2 mb-4">
                  <span className="text-[10px] text-[#EBD3A5]/80 uppercase tracking-[0.2em]">From</span>
                  <span className="font-display text-4xl font-semibold text-white tracking-[-0.02em] leading-none">Madikeri</span>
                  <div className="flex items-center gap-2">
                    <div className="w-px h-6 bg-[#D9B77A]/40" />
                    <ArrowRight className="text-[#D9B77A] rotate-90" size={16} />
                  </div>
                  <span className="text-[10px] text-[#EBD3A5]/80 uppercase tracking-[0.2em]">To</span>
                  <span className="font-display text-4xl font-semibold text-white tracking-[-0.02em] leading-none">Coimbatore</span>
                </div>

                <div className="hidden md:flex items-center gap-4 mb-4">
                  <div>
                    <span className="text-[10px] text-[#EBD3A5]/80 uppercase tracking-[0.2em] block mb-1">From</span>
                    <span className="font-display text-[3.35rem] leading-none font-semibold text-white tracking-[-0.02em]">Madikeri</span>
                  </div>
                  <div className="flex items-center gap-2 flex-1 px-4">
                    <div className="flex-1 h-px bg-[#D9B77A]/35" />
                    <motion.div
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ArrowRight className="text-[#D9B77A]" size={20} />
                    </motion.div>
                    <div className="flex-1 h-px bg-[#D9B77A]/35" />
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#EBD3A5]/80 uppercase tracking-[0.2em] block mb-1">To</span>
                    <span className="font-display text-[3.35rem] leading-none font-semibold text-white tracking-[-0.02em]">Coimbatore</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-[#D9B77A]/80 mt-0.5 shrink-0" />
                  <span className="text-[#F5F2EC]/75 text-sm text-left leading-relaxed">
                    <span className="text-[#EBD3A5]/85 mr-1 font-medium">via</span>
                    Madikeri → Murnad → Virajpet → Gonikoppa → Hunsur → Mysore → Bangalore → Hosur → Krishnagiri → Dharmapuri → Salem → Erode → Coimbatore
                  </span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 border-t md:border-t-0 border-[#34433D] pt-4 md:pt-0 shrink-0">
                <div className="flex items-center gap-1.5 text-[#F5F2EC]/80 tabular-nums">
                  <Clock size={14} className="text-[#D9B77A]" />
                  <span className="text-sm">Est. 6h 00m</span>
                </div>
                <div className="text-right flex flex-col items-end gap-1.5">
                  <span className="text-[11px] font-semibold text-[#D9B77A] uppercase tracking-[0.2em]">
                    Coming Soon
                  </span>
                  <span className="text-xs font-medium text-[#EBD3A5]/75 group-hover:text-[#EBD3A5] transition-colors">
                    Select route →
                  </span>
                </div>
              </div>
            </div>
          </button>
        </motion.div>

        {/* Other Routes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {otherRoutes.map((route, i) => (
            <motion.button
              type="button"
              key={`${route.from}-${route.to}`}
              initial={{ opacity: 0, x: routeCardDirections[i].x, y: routeCardDirections[i].y }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, type: "spring", bounce: 0.2 }}
              whileHover={{ y: -4 }}
              onClick={() => selectRoute(route.from, route.to)}
              aria-label={`Select route from ${route.from} to ${route.to}`}
              className="w-full text-left glass-panel-light p-5 group hover:border-[#D9B77A] hover:shadow-[0_14px_34px_-10px_rgba(12,23,21,0.14)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B77A]"
            >
              <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                <span className="font-display text-[1.4rem] leading-tight font-semibold text-[#171917] tracking-[-0.01em]">{route.from}</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                >
                  <ArrowRight size={14} className="text-[#946A24] flex-shrink-0" />
                </motion.div>
                <span className="font-display text-[1.4rem] leading-tight font-semibold text-[#171917] tracking-[-0.01em]">{route.to}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EAE6DF]/80">
                <div className="flex items-center gap-1.5 text-[#626762] tabular-nums">
                  <Clock size={12} className="text-[#946A24]/80" />
                  <span className="text-xs font-medium">{route.duration} · Coming Soon</span>
                </div>
                <span className="text-[11px] font-semibold text-[#946A24] opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0">
                  Select →
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Upcoming Connectivity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-5"
        >
          <h3 className="font-display text-2xl md:text-[1.85rem] font-semibold text-[#171917] tracking-[-0.015em] shrink-0">
            Upcoming Connectivity
          </h3>
          <div className="h-px flex-1 hairline-gold" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {upcomingRoutes.map((route, i) => (
            <motion.button
              type="button"
              key={`${route.from}-${route.to}`}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", bounce: 0.25 }}
              whileHover={{ y: -3 }}
              onClick={() => selectRoute(route.from, route.to)}
              aria-label={`Select upcoming route from ${route.from} to ${route.to}`}
              className="w-full text-left glass-panel-light p-4 group hover:border-[#D9B77A] hover:shadow-[0_12px_28px_-8px_rgba(12,23,21,0.12)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B77A]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-display text-xl font-semibold text-[#171917] truncate tracking-[-0.01em]">{route.from}</span>
                  <ArrowRight size={13} className="text-[#946A24] flex-shrink-0" />
                  <span className="font-display text-xl font-semibold text-[#171917] truncate tracking-[-0.01em]">{route.to}</span>
                </div>
                <span className="text-[11px] font-semibold text-[#946A24] opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0">
                  Select →
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#626762] mt-2 tabular-nums">
                <Clock size={11} className="text-[#946A24]/80" />
                <span className="text-xs font-medium">{route.duration} · Coming Soon</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowRightLeft, Search, Users, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useBooking } from "@/lib/booking-context";
import {
  CITIES,
  MONTH_FULL,
  formatJourneyDate,
  getDaysInMonth,
  isPastCalendarDate,
  swapCities,
} from "@/lib/booking";

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
import HERO_IMAGE_SRC from "@/assets/images/varanam_highland_coach_1797101316721.jpg";

function CustomCalendar({
  value,
  onChange,
  onClose,
}: {
  value: Date;
  onChange: (d: Date) => void;
  onClose: () => void;
}) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(value.getFullYear());
  const [viewMonth, setViewMonth] = useState(value.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const isToday = (d: number) =>
    d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
  const isSelected = (d: number) =>
    d === value.getDate() && viewMonth === value.getMonth() && viewYear === value.getFullYear();
  const isPast = (d: number) => isPastCalendarDate(viewYear, viewMonth, d, today);

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-0 mt-2 rounded-2xl overflow-hidden border border-[#D8D4CC] shadow-[0_24px_48px_-12px_rgba(12,23,21,0.38)]"
      style={{ background: "#FFFFFF", minWidth: "284px", zIndex: 9999 }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#EAE6DF] bg-[#F5F2EC]">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#626762] hover:text-[#101F1C] hover:bg-[#EAE6DF] transition-colors duration-150"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-[#171917] font-bold text-sm tracking-wide tabular-nums">
          {MONTH_FULL[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#626762] hover:text-[#101F1C] hover:bg-[#EAE6DF] transition-colors duration-150"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 px-3 pt-3 pb-1 gap-1">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="text-center text-[10px] font-bold text-[#626762] uppercase tracking-wider">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 px-3 pb-3 gap-1 tabular-nums">
        {cells.map((d, i) => (
          <div key={i} className="aspect-square">
            {d !== null && (
              <button
                type="button"
                onClick={() => {
                  onChange(new Date(viewYear, viewMonth, d));
                  onClose();
                }}
                disabled={isPast(d)}
                className={`w-full h-full rounded-lg text-xs font-semibold flex items-center justify-center transition-colors duration-150
                  ${isSelected(d) ? "bg-[#101F1C] text-[#EBD3A5] font-bold shadow-sm" : ""}
                  ${isToday(d) && !isSelected(d) ? "border border-[#9E7838] text-[#9E7838]" : ""}
                  ${!isSelected(d) && !isPast(d) ? "text-[#171917] hover:bg-[#EAE6DF]" : ""}
                  ${isPast(d) ? "text-[#626762]/35 cursor-not-allowed" : ""}
                `}
              >
                {d}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 px-3 pb-3">
        {[
          { label: "Today", date: today },
          { label: "Tomorrow", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1) },
          { label: "+2 Days", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2) },
        ].map(({ label, date }) => (
          <button
            type="button"
            key={label}
            onClick={() => {
              onChange(date);
              onClose();
            }}
            className="flex-1 py-1.5 rounded-lg bg-[#F5F2EC] text-[#171917] hover:bg-[#101F1C] hover:text-[#EBD3A5] text-[10px] font-bold uppercase tracking-wide transition-colors duration-150 border border-[#D8D4CC]"
          >
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function Hero() {
  const { toast } = useToast();
  const {
    fromCity,
    setFromCity,
    toCity,
    setToCity,
    date,
    setDate,
    passengers,
    setPassengers,
    highlightBooking,
  } = useBooking();
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [calOpen, setCalOpen] = useState(false);
  const [heroImgLoaded, setHeroImgLoaded] = useState(true);
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target as Node)) {
        setFromOpen(false);
        setToOpen(false);
        setCalOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSwap = () => {
    const [nextFrom, nextTo] = swapCities(fromCity, toCity);
    setFromCity(nextFrom);
    setToCity(nextTo);
  };

  const handleSearch = () => {
    toast({
      title: "Coming Soon!",
      description: "VARANAM TOUR AND HOLIDAYS is launching soon. Join the waitlist below!",
    });
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  const formattedDate = formatJourneyDate(date);

  return (
    <section className="relative min-h-[86vh] flex items-center justify-center pt-36 md:pt-40 pb-14">
      {/* Bespoke highland coach hero backdrop with layered twilight fallback & measured scrims */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 65% 40%, rgba(217, 183, 122, 0.22), transparent 55%), linear-gradient(160deg, #0C1715 0%, #101F1C 52%, #19312C 100%)",
        }}
      >
        {heroImgLoaded && (
          <img
            src={HERO_IMAGE_SRC}
            alt="Varanam Tour and Holidays luxury highland coach on a misty mountain highway at twilight"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgLoaded(false)}
            className="w-full h-full object-cover object-center"
            style={{
              animation: "heroPulse 24s ease-in-out infinite",
              transform: "scale(1.04)",
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C1715]/88 via-[#101F1C]/62 to-[#101F1C]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,23,21,0.48)_0%,transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_38%,rgba(217,183,122,0.12),transparent_55%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[3rem] sm:text-6xl md:text-7xl lg:text-[5.75rem] font-semibold leading-[0.98] tracking-[-0.025em] text-white mb-6 max-w-4xl text-shadow-premium"
        >
          India's{" "}
          <span className="text-gradient-gold italic font-semibold tracking-[-0.015em]">Smartest Way</span>
          <br className="hidden md:block" />{" "}to Travel.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-[1.15rem] text-[#F5F2EC]/88 font-normal leading-relaxed max-w-2xl mb-6"
        >
          Experience next-generation luxury road transport. Premium sleeper coaches, real-time tracking, and unmatched comfort.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="h-px w-28 mb-5 hairline-gold"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="text-[#EBD3A5] font-medium tracking-[0.24em] uppercase text-[11px] mb-11"
        >
          Don't worry when you travel with Varanam
        </motion.p>

        {/* Booking Widget */}
        <motion.div
          id="booking-widget"
          ref={widgetRef}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-5xl booking-panel-porcelain p-3 md:p-4 scroll-mt-28 ${
            highlightBooking ? "booking-panel-highlight" : ""
          }`}
          style={{ position: "relative", zIndex: 40 }}
        >
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-2 items-stretch">
            {/* FROM */}
            <div className="flex-1 lg:flex-[2]" style={{ position: "relative" }}>
              <button
                type="button"
                aria-label={`Leaving from ${fromCity}`}
                aria-expanded={fromOpen}
                onClick={() => {
                  setFromOpen((v) => !v);
                  setToOpen(false);
                  setCalOpen(false);
                }}
                className="w-full h-14 rounded-xl glass-input text-[#171917] flex items-center pl-11 pr-4"
              >
                <div className="flex flex-col items-start min-w-0">
                  <span className="text-[9px] font-semibold text-[#626762] uppercase tracking-widest leading-none mb-0.5">
                    Leaving from
                  </span>
                  <span className="font-semibold text-sm truncate text-[#171917]">{fromCity}</span>
                </div>
              </button>
              <MapPin
                className="absolute left-4 top-[50%] -translate-y-1/2 text-[#9E7838] pointer-events-none"
                size={16}
                style={{ top: "27px" }}
              />
              <AnimatePresence>
                {fromOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 mt-2 rounded-2xl overflow-auto border border-[#D8D4CC] shadow-[0_24px_48px_-12px_rgba(12,23,21,0.36)]"
                    style={{ top: "100%", background: "#FFFFFF", zIndex: 9999, maxHeight: "260px" }}
                  >
                    {CITIES.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => {
                          setFromCity(c);
                          setFromOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-[#171917] hover:bg-[#F5F2EC] transition-colors duration-150 flex items-center justify-between border-b border-[#EAE6DF] last:border-0"
                      >
                        <span className={c === fromCity ? "font-bold text-[#101F1C]" : ""}>{c}</span>
                        {c === fromCity && <Check size={13} className="text-[#9E7838]" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SWAP */}
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap origin and destination cities"
              className="hidden lg:flex w-10 h-14 items-center justify-center text-[#101F1C] hover:text-[#9E7838] transition-colors duration-150 shrink-0 rounded-xl hover:bg-[#EAE6DF]/80"
            >
              <ArrowRightLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap origin and destination cities"
              className="lg:hidden self-center w-10 h-10 rounded-full flex items-center justify-center text-[#101F1C] border border-[#D8D4CC] shadow-sm hover:border-[#9E7838] transition-colors duration-150"
              style={{ background: "#FFFFFF" }}
            >
              <ArrowRightLeft size={16} className="rotate-90" />
            </button>

            {/* TO */}
            <div className="flex-1 lg:flex-[2]" style={{ position: "relative" }}>
              <button
                type="button"
                aria-label={`Going to ${toCity}`}
                aria-expanded={toOpen}
                onClick={() => {
                  setToOpen((v) => !v);
                  setFromOpen(false);
                  setCalOpen(false);
                }}
                className="w-full h-14 rounded-xl glass-input text-[#171917] flex items-center pl-11 pr-4"
              >
                <div className="flex flex-col items-start min-w-0">
                  <span className="text-[9px] font-semibold text-[#626762] uppercase tracking-widest leading-none mb-0.5">
                    Going to
                  </span>
                  <span className="font-semibold text-sm truncate text-[#171917]">{toCity}</span>
                </div>
              </button>
              <MapPin
                className="absolute left-4 text-[#9E7838] pointer-events-none"
                size={16}
                style={{ top: "27px", transform: "translateY(-50%)" }}
              />
              <AnimatePresence>
                {toOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 mt-2 rounded-2xl overflow-auto border border-[#D8D4CC] shadow-[0_24px_48px_-12px_rgba(12,23,21,0.36)]"
                    style={{ top: "100%", background: "#FFFFFF", zIndex: 9999, maxHeight: "260px" }}
                  >
                    {CITIES.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => {
                          setToCity(c);
                          setToOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-[#171917] hover:bg-[#F5F2EC] transition-colors duration-150 flex items-center justify-between border-b border-[#EAE6DF] last:border-0"
                      >
                        <span className={c === toCity ? "font-bold text-[#101F1C]" : ""}>{c}</span>
                        {c === toCity && <Check size={13} className="text-[#9E7838]" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* DATE */}
            <div className="flex-1 lg:flex-[2]" style={{ position: "relative" }}>
              <button
                type="button"
                aria-label={`Date of Journey: ${formattedDate}`}
                aria-expanded={calOpen}
                onClick={() => {
                  setCalOpen((v) => !v);
                  setFromOpen(false);
                  setToOpen(false);
                }}
                className="w-full h-14 rounded-xl glass-input text-[#171917] flex items-center pl-11 pr-4"
              >
                <div className="flex flex-col items-start min-w-0">
                  <span className="text-[9px] font-semibold text-[#626762] uppercase tracking-widest leading-none mb-0.5">
                    Date of Journey
                  </span>
                  <span className="font-semibold text-sm text-[#101F1C] tabular-nums">{formattedDate}</span>
                </div>
              </button>
              <div className="absolute left-4 pointer-events-none" style={{ top: "27px", transform: "translateY(-50%)" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="2.5" width="14" height="12.5" rx="2.5" stroke="#9E7838" strokeWidth="1.5" />
                  <line x1="1" y1="6" x2="15" y2="6" stroke="#9E7838" strokeWidth="1.2" />
                  <line x1="4.5" y1="1" x2="4.5" y2="4" stroke="#9E7838" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="11.5" y1="1" x2="11.5" y2="4" stroke="#9E7838" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="5" cy="9.5" r="1" fill="#9E7838" />
                  <circle cx="8" cy="9.5" r="1" fill="#9E7838" />
                  <circle cx="11" cy="9.5" r="1" fill="#9E7838" />
                  <circle cx="5" cy="12.5" r="1" fill="#9E7838" fillOpacity="0.6" />
                  <circle cx="8" cy="12.5" r="1" fill="#9E7838" fillOpacity="0.6" />
                </svg>
              </div>
              <AnimatePresence>
                {calOpen && (
                  <CustomCalendar value={date} onChange={setDate} onClose={() => setCalOpen(false)} />
                )}
              </AnimatePresence>
            </div>

            {/* PASSENGERS */}
            <div className="flex-1 lg:flex-[1]" style={{ position: "relative" }}>
              <Users
                className="absolute left-4 text-[#9E7838] z-10 pointer-events-none"
                size={16}
                style={{ top: "27px", transform: "translateY(-50%)" }}
              />
              <div className="w-full h-14 rounded-xl glass-input flex flex-col items-start justify-center text-left pl-11 pr-4">
                <label
                  htmlFor="passenger-select"
                  className="text-[9px] font-semibold text-[#626762] uppercase tracking-widest leading-none mb-0.5"
                >
                  Passengers
                </label>
                <select
                  id="passenger-select"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-[#171917] font-semibold text-sm appearance-none cursor-pointer tabular-nums"
                >
                  <option value="1" className="bg-white text-[#171917]">1 Seat</option>
                  <option value="2" className="bg-white text-[#171917]">2 Seats</option>
                  <option value="3" className="bg-white text-[#171917]">3 Seats</option>
                  <option value="4" className="bg-white text-[#171917]">4+ Seats</option>
                </select>
              </div>
            </div>

            {/* SEARCH */}
            <button
              type="button"
              onClick={handleSearch}
              className="h-14 rounded-xl bg-[#101F1C] hover:bg-[#172B27] active:scale-[0.99] text-[#F5F2EC] border border-[#34433D] font-semibold text-base flex items-center justify-center gap-2 glow-primary transition-all duration-200 lg:w-36 w-full shrink-0"
            >
              <Search size={18} className="text-[#D9B77A]" />
              Search
            </button>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { transform: scale(1.04); }
          50% { transform: scale(1.07); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes heroPulse {
            0%, 100% { transform: scale(1.04); }
          }
        }
      `}</style>
    </section>
  );
}

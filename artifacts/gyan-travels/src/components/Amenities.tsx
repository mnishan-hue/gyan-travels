import { useState } from "react";
import { motion } from "framer-motion";
import {
  BedDouble, Wifi, BatteryCharging, Tv, Wind, Coffee,
  Headphones, Shield, Lightbulb, Lock, Smartphone, Star
} from "lucide-react";

import CABIN_IMAGE_SRC from "@/assets/images/varanam_sleeper_cabin_1797104797504.jpg";

const amenities = [
  { icon: BedDouble, label: "Luxury Sleeper Pods", desc: "Ergonomic reclining beds with memory foam" },
  { icon: Wifi, label: "Free High-Speed Wi-Fi", desc: "Stay connected throughout your journey" },
  { icon: BatteryCharging, label: "USB & Type-C Charging", desc: "Individual charging ports at every seat" },
  { icon: Tv, label: "Personal Entertainment", desc: "In-seat screens with movies & music" },
  { icon: Wind, label: "Climate Control", desc: "Individual air conditioning vents" },
  { icon: Coffee, label: "Complimentary Snacks", desc: "Light refreshments on select routes" },
  { icon: Headphones, label: "Noise Isolation", desc: "Quiet cabin for restful sleep" },
  { icon: Shield, label: "CCTV Surveillance", desc: "24/7 security monitoring onboard" },
  { icon: Lightbulb, label: "Personal Reading Light", desc: "Adjustable ambient lighting" },
  { icon: Lock, label: "Secure Luggage", desc: "Locked undercarriage storage" },
  { icon: Smartphone, label: "Live Tracking", desc: "Real-time bus location updates" },
  { icon: Star, label: "Premium Bedding", desc: "Clean blankets, pillows & curtains" },
];

export function Amenities() {
  const [cabinImgLoaded, setCabinImgLoaded] = useState(true);

  return (
    <section className="py-24 bg-[#F5F2EC] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-[#D9B77A]/10 blur-[120px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            Onboard <span className="text-gradient-gold-light italic font-semibold">Amenities</span>
          </h2>
          <p className="text-[#626762] text-lg max-w-xl mx-auto">
            Everything you need for a comfortable, connected, and restful journey.
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.2 }}
          className="bg-[#101F1C] border border-[#34433D] rounded-[2rem] p-6 md:p-8 mb-12 overflow-hidden relative shadow-[inset_0_1px_0_rgba(235,211,165,0.12),0_20px_48px_-14px_rgba(12,23,21,0.4)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 relative z-10">
            <div className="lg:col-span-7 flex flex-col justify-center items-start gap-4 md:pr-4">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-14 h-14 rounded-2xl bg-[#D9B77A]/15 border border-[#D9B77A]/35 flex-shrink-0 flex items-center justify-center"
                >
                  <BedDouble className="h-7 w-7 text-[#D9B77A]" />
                </motion.div>
                <span className="text-[#EBD3A5] text-[11px] font-medium uppercase tracking-[0.22em]">
                  Signature Suite Cabin
                </span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-[-0.015em] leading-[1.08]">
                Luxury Sleeper Experience
              </h3>
              <p className="text-[#F5F2EC]/82 text-base md:text-lg max-w-2xl leading-relaxed">
                Our flagship sleeper coaches offer fully reclining pods with memory foam padding, privacy curtains, personal storage, and premium bedding — giving you a hotel-quality rest on the road.
              </p>
              <div className="h-px w-20 mt-1 hairline-gold" />
            </div>

            <div className="lg:col-span-5">
              <div
                className="aspect-[4/3] w-full lg:h-full rounded-[calc(2rem-1.25rem)] overflow-hidden border border-[#D9B77A]/30 relative shadow-[0_18px_40px_-12px_rgba(12,23,21,0.65)] flex items-center justify-center"
                style={{
                  background: "linear-gradient(145deg, #162925 0%, #0C1715 100%)",
                }}
              >
                {cabinImgLoaded ? (
                  <img
                    src={CABIN_IMAGE_SRC}
                    alt="Inside a private Varanam sleeper pod featuring deep emerald quilted leather, walnut trim, and warm brass sconce lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setCabinImgLoaded(false)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 p-6 text-center">
                    <BedDouble className="h-10 w-10 text-[#D9B77A]" />
                    <span className="font-display text-xl text-[#EBD3A5]">Signature Sleeper Suite</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1715]/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenities.map((amenity, idx) => (
            <motion.div
              key={amenity.label}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.035, duration: 0.4, type: "spring", bounce: 0.25 }}
              whileHover={{ y: -4 }}
              className="glass-panel-light rounded-2xl p-5 hover:border-[#D9B77A] hover:shadow-[0_14px_30px_-10px_rgba(12,23,21,0.13)] group transition-all duration-200 cursor-default"
            >
              <motion.div
                whileHover={{ rotate: 12 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 rounded-xl bg-[#F5F2EC] border border-[#D8D4CC] text-[#101F1C] mb-3 flex items-center justify-center group-hover:bg-[#101F1C] group-hover:text-[#D9B77A] group-hover:border-[#34433D] transition-colors duration-200"
              >
                <amenity.icon size={18} />
              </motion.div>
              <p className="text-sm font-bold text-[#171917] mb-1 tracking-tight leading-tight">
                {amenity.label}
              </p>
              <p className="text-xs text-[#626762] leading-snug group-hover:text-[#171917]/80 transition-colors duration-200">
                {amenity.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

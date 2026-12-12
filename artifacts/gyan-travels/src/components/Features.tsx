import { motion } from "framer-motion";
import { Bus, Map, ShieldCheck, Sparkles, Headset, CreditCard } from "lucide-react";

const features = [
  { icon: Bus, title: "Luxury Sleeper Coaches", description: "Ergonomically designed pods with premium bedding, privacy blinds, and personal entertainment." },
  { icon: Map, title: "Real-Time GPS Tracking", description: "Share your live journey status with family. Precise ETA updates straight to your phone." },
  { icon: ShieldCheck, title: "Verified Drivers", description: "Highly trained, background-verified professionals ensuring a safe and smooth ride." },
  { icon: Sparkles, title: "Sanitized Buses", description: "Deep cleaning and UV sanitization before every trip for your health and peace of mind." },
  { icon: Headset, title: "24/7 Customer Support", description: "Dedicated travel concierges available around the clock to assist you." },
  { icon: CreditCard, title: "Seamless Digital Payments", description: "One-click bookings, flexible cancellations, and instant refunds directly to your wallet." },
];

const cardVariants = [
  { initial: { opacity: 0, x: -40, rotateY: -10 }, animate: { opacity: 1, x: 0, rotateY: 0 } },
  { initial: { opacity: 0, y: -40 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, x: 40, rotateY: 10 }, animate: { opacity: 1, x: 0, rotateY: 0 } },
  { initial: { opacity: 0, x: -40, scale: 0.9 }, animate: { opacity: 1, x: 0, scale: 1 } },
  { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, x: 40, scale: 0.9 }, animate: { opacity: 1, x: 0, scale: 1 } },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-[#EAE6DF] to-[#F5F2EC] relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#D9B77A]/10 blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            The <span className="text-gradient-gold-light italic font-semibold">Varanam</span> Edge
          </h2>
          <p className="text-[#626762] text-lg max-w-xl mx-auto">
            Bringing aviation-grade standards to Indian road travel with next-gen luxury coaches.
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={cardVariants[idx].initial}
              whileInView={cardVariants[idx].animate}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.55, type: "spring", bounce: 0.25 }}
              whileHover={{ y: -5 }}
              className="glass-panel-light rounded-3xl p-6 md:p-8 hover:border-[#D9B77A] hover:shadow-[0_18px_40px_-12px_rgba(12,23,21,0.14)] transition-all duration-200 group overflow-hidden relative cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D9B77A]/0 to-[#D9B77A]/0 group-hover:from-[#D9B77A]/8 group-hover:to-transparent transition-all duration-300 rounded-3xl pointer-events-none" />
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#101F1C] border border-[#34433D] shadow-[inset_0_1px_0_rgba(235,211,165,0.15)] text-[#D9B77A] mb-5 flex items-center justify-center"
                >
                  <feature.icon className="h-6 w-6 md:h-7 md:w-7" />
                </motion.div>
                <h3 className="text-lg md:text-xl font-bold text-[#171917] mb-2 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-[#626762] leading-relaxed group-hover:text-[#171917]/85 transition-colors duration-200">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

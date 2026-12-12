import { motion } from "framer-motion";
import { Shield, Heart, Leaf, Zap } from "lucide-react";

const commitments = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Live GPS tracking on every journey, 24/7 emergency response protocols, and comprehensive travel insurance for complete peace of mind.",
  },
  {
    icon: Heart,
    title: "Guest Comfort",
    description: "Premium amenities, high-speed Wi-Fi, personal entertainment, and attentive service — because every moment of your journey matters.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Emission-compliant fleet with a clear roadmap to carbon neutrality. Travel luxuriously without compromising the planet.",
  },
  {
    icon: Zap,
    title: "Tech-Enabled",
    description: "AI-powered predictive maintenance, smart seat reservations, and digital operations keep your experience seamless and ahead of its time.",
  },
];

export function Commitment() {
  return (
    <section className="relative py-20" style={{ background: "#101F1C" }}>
      <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-white mb-4">
            Our <span className="text-gradient-gold italic font-semibold">Commitment</span>
          </h2>
          <p className="text-[#F5F2EC]/75 text-lg max-w-xl mx-auto">
            Four pillars that define everything we do
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {commitments.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#162925] border border-[#34433D] rounded-2xl p-6 flex items-start gap-5 hover:-translate-y-1 hover:border-[#D9B77A]/55 transition-all duration-200 shadow-[inset_0_1px_0_rgba(235,211,165,0.08),0_16px_38px_-12px_rgba(12,23,21,0.5)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#D9B77A]/15 border border-[#D9B77A]/35 flex items-center justify-center shrink-0">
                <item.icon className="text-[#D9B77A]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2 tracking-tight">{item.title}</h3>
                <p className="text-[#F5F2EC]/75 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-px hairline-gold" />
    </section>
  );
}

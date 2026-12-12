import { motion } from "framer-motion";
import { Star, TrendingUp, Award, Users } from "lucide-react";

const cards = [
  {
    icon: Star,
    value: "5-Star",
    title: "Premium Experience",
    description: "Hotel-grade luxury in every coach, from boarding to arrival at your destination.",
  },
  {
    icon: TrendingUp,
    value: "20% Lower",
    title: "Best Fares",
    description: "Premium experience at prices 20% lower than comparable luxury transport options.",
  },
  {
    icon: Award,
    value: "ISO 9001:2015",
    title: "Industry Leading",
    description: "Certified quality management systems ensuring world-class service delivery.",
  },
  {
    icon: Users,
    value: "50K+ Members",
    title: "Growing Community",
    description: "Join thousands of discerning travelers who've already signed up for early access.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative py-20" style={{ background: "#F5F2EC" }}>
      <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            Why Choose <span className="text-gradient-gold-light italic font-semibold">Varanam</span>
          </h2>
          <p className="text-[#626762] text-lg max-w-xl mx-auto">
            The numbers speak. The experience speaks louder.
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel-light p-6 group hover:-translate-y-1 hover:border-[#D9B77A] hover:shadow-[0_16px_34px_-10px_rgba(12,23,21,0.13)] transition-all duration-200 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-[#101F1C] border border-[#34433D] shadow-[inset_0_1px_0_rgba(235,211,165,0.15)] flex items-center justify-center mb-4">
                <card.icon className="text-[#D9B77A]" size={24} />
              </div>
              <p className="font-display text-[1.75rem] leading-tight font-semibold tabular-nums text-gradient-gold-light mb-1">{card.value}</p>
              <h3 className="font-bold text-[#171917] text-base mb-2 tracking-tight">{card.title}</h3>
              <p className="text-[#626762] text-sm leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

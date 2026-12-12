import { motion } from "framer-motion";
import { Search, MapPin, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search & Select",
    description: "Enter your origin, destination, and travel date to explore available premium routes.",
    step: "01",
  },
  {
    icon: MapPin,
    title: "Book Your Seat",
    description: "Choose your preferred seat type — sleeper, semi-sleeper, or premium pods.",
    step: "02",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Pay seamlessly via UPI, cards, or wallets. Instant confirmation in seconds.",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Enjoy Your Journey",
    description: "Board and relax. Your luxury experience begins the moment you step in.",
    step: "04",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 scroll-mt-20" style={{ background: "#EAE6DF" }}>
      <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            How <span className="text-gradient-gold-light italic font-semibold">Varanam Works</span>
          </h2>
          <p className="text-[#626762] text-lg max-w-xl mx-auto">
            Book your luxury journey in four simple steps
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[52px] left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-gradient-to-r from-transparent via-[#D9B77A]/60 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel-light p-6 relative hover:-translate-y-1 hover:border-[#D9B77A] hover:shadow-[0_16px_34px_-10px_rgba(12,23,21,0.13)] transition-all duration-200"
              >
                <div className="absolute top-4 right-5 font-display font-semibold tabular-nums text-4xl text-[#101F1C]/14">
                  {step.step}
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#101F1C] border border-[#34433D] shadow-[inset_0_1px_0_rgba(235,211,165,0.15)] flex items-center justify-center mb-4">
                  <step.icon className="text-[#D9B77A]" size={24} />
                </div>
                <h3 className="font-bold text-[#171917] text-lg mb-2 tracking-tight">{step.title}</h3>
                <p className="text-[#626762] text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

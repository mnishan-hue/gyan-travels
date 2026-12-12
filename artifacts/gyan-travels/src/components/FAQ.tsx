import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "When will Varanam Tour and Holidays officially launch?",
    a: "We are currently in the final stages of preparation. Join our waitlist to be among the first to know when we go live and to receive exclusive early-bird benefits.",
  },
  {
    q: "What makes Varanam Tour and Holidays different from other bus services?",
    a: "Varanam redefines road travel with hotel-grade sleeper coaches, real-time GPS tracking, verified professional drivers, and a digital-first booking experience — all at prices 20% lower than comparable luxury transport.",
  },
  {
    q: "What amenities are available on board?",
    a: "Our coaches feature luxury sleeper pods with memory foam mattresses, privacy curtains, personal reading lights, USB & Type-C charging, complimentary high-speed Wi-Fi, climate control, noise isolation, personal entertainment screens, complimentary snacks, and CCTV surveillance.",
  },
  {
    q: "How can I book a ticket?",
    a: "Once we launch, you'll be able to book directly through our website or mobile app using our seamless booking system. Payment options will include UPI, credit/debit cards, net banking, and popular wallets.",
  },
  {
    q: "What is the cancellation and refund policy?",
    a: "We offer flexible cancellation with full refunds up to 24 hours before departure and partial refunds up to 4 hours before. Detailed policies will be published at launch.",
  },
  {
    q: "Are the buses safe?",
    a: "Absolutely. Safety is our highest priority. Every bus has real-time GPS tracking, emergency response protocols, comprehensive insurance coverage, and is maintained to the highest mechanical standards. All drivers are background-verified and undergo regular health checks.",
  },
  {
    q: "Which cities will you operate in at launch?",
    a: "Our launch network will include Bangalore, Chennai, Hyderabad, Mumbai, Kochi, Coimbatore, Delhi, Jaipur, Mysore, Pune, and Goa. We'll be expanding rapidly to more cities after launch.",
  },
  {
    q: "What benefits do waitlist members get?",
    a: "Waitlist members receive priority booking access before the general public, exclusive launch discounts, early access to route announcements, and special loyalty rewards that non-waitlist members won't receive.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 scroll-mt-20" style={{ background: "#F5F2EC" }}>
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-[#171917] mb-4">
            Frequently Asked <span className="text-gradient-gold-light italic font-semibold">Questions</span>
          </h2>
          <p className="text-[#626762] text-lg">
            Everything you need to know before we launch
          </p>
          <div className="h-px w-24 mx-auto mt-6 hairline-gold" />
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`glass-panel-light overflow-hidden transition-all duration-200 ${
                openIndex === i ? "border-[#D9B77A] shadow-[0_12px_28px_-8px_rgba(12,23,21,0.12)]" : "border-[#D8D4CC]"
              }`}
            >
              <button
                type="button"
                aria-expanded={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4"
              >
                <span
                  className={`font-medium text-sm md:text-base leading-relaxed ${
                    openIndex === i ? "text-[#101F1C] font-semibold" : "text-[#171917]"
                  }`}
                >
                  {faq.q}
                </span>
                <div
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                    openIndex === i
                      ? "bg-[#101F1C] text-[#D9B77A]"
                      : "border border-[#D8D4CC] text-[#626762]"
                  }`}
                >
                  {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="border-t border-[#EAE6DF] px-5 md:px-6 py-4">
                      <p className="text-[#626762] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/917349549367?text=Hi%20Varanam%20Tour%20and%20Holidays!%20I%20want%20to%20know%20more%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Varanam Tour and Holidays on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#101F1C] border border-[#D9B77A]/55 text-[#25D366] shadow-[0_14px_34px_-8px_rgba(12,23,21,0.55),inset_0_1px_0_rgba(235,211,165,0.16)] hover:border-[#D9B77A] hover:bg-[#162925] transition-colors duration-200"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", delay: 1.5, stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
    >
      <SiWhatsapp size={24} className="relative z-10" />
    </motion.a>
  );
}

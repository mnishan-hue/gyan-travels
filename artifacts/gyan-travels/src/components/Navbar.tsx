import { useState, useEffect } from "react";
import { Menu, X, Bus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { id: "features", label: "Features" },
  { id: "routes", label: "Routes" },
  { id: "how-it-works", label: "How It Works" },
  { id: "faq", label: "FAQ" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id));
      let current = "";
      sections.forEach((el) => {
        if (el && window.scrollY >= el.offsetTop - 120) current = el.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-2" : "py-3"}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`flex items-center justify-between px-5 py-3 md:px-7 rounded-2xl transition-all duration-300 ${
            isScrolled
              ? "bg-[#101F1C]/95 border border-[#34433D] shadow-[inset_0_1px_0_rgba(235,211,165,0.1),0_12px_36px_rgba(12,23,21,0.5)] backdrop-blur-xl"
              : "bg-[#101F1C]/55 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_30px_rgba(12,23,21,0.3)] backdrop-blur-lg"
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Varanam Tour and Holidays — Back to top"
            className="flex items-center group shrink-0"
          >
            <img
              src="/varanam-nav-light.png"
              alt="Varanam Tour and Holidays"
              className="h-9 md:h-10 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
            />
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  activeSection === link.id
                    ? "text-[#EBD3A5]"
                    : "text-[#F5F2EC]/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-[#D9B77A]/12 border border-[#D9B77A]/30"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("waitlist")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-[#101F1C] whitespace-nowrap shrink-0 transition-all"
              style={{
                background: "linear-gradient(135deg, #D9B77A, #EBD3A5)",
                boxShadow: "0 0 20px rgba(217, 183, 122, 0.25)",
              }}
            >
              <Bus size={15} />
              Join Waitlist
            </motion.button>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl border border-[#34433D] overflow-hidden shadow-2xl"
            style={{ background: "rgba(16, 31, 28, 0.97)", backdropFilter: "blur(20px)" }}
          >
            <div className="p-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-[#F5F2EC]/85 hover:text-white hover:bg-white/10 transition-all"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="border-t border-[#34433D] p-3">
              <button
                type="button"
                onClick={() => scrollTo("waitlist")}
                className="w-full py-3 rounded-xl font-bold text-sm text-[#101F1C] flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #D9B77A, #EBD3A5)" }}
              >
                <Bus size={15} />
                Join Waitlist
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

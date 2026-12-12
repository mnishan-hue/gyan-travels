import { MapPin, Phone, Mail, Linkedin } from "lucide-react";
import { SiWhatsapp, SiFacebook, SiX, SiInstagram } from "react-icons/si";

export function Footer() {
  return (
    <footer style={{ background: "#0C1715" }} className="relative border-t border-[#34433D]/70">
      <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <img
                src="/varanam-logo-light.png"
                alt="Varanam Tour and Holidays"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="font-display text-[#F5F2EC]/75 text-base leading-relaxed mb-5 italic">
              "Don't worry when you travel with Varanam"
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: SiFacebook, label: "Facebook", href: "#" },
                { Icon: SiX, label: "Twitter", href: "#" },
                { Icon: SiInstagram, label: "Instagram", href: "#" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-[#34433D] flex items-center justify-center text-[#F5F2EC]/55 hover:text-[#D9B77A] hover:border-[#D9B77A]/50 transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#34433D] flex items-center justify-center text-[#F5F2EC]/55 hover:text-[#D9B77A] hover:border-[#D9B77A]/50 transition-all"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Press & Media", "Sustainability"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#F5F2EC]/60 hover:text-[#D9B77A] text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-3">
              {["Help Center", "Terms of Service", "Privacy Policy", "Cancellation Policy"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#F5F2EC]/60 hover:text-[#D9B77A] text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D9B77A] shrink-0 mt-0.5" />
                <span className="text-[#F5F2EC]/60 text-sm">Gonikopal, Coorg, Karnataka — 571213</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#D9B77A] shrink-0" />
                <a href="tel:+917349549367" className="text-[#F5F2EC]/60 hover:text-[#D9B77A] text-sm transition-colors">
                  +91 73495 49367
                </a>
              </li>
              <li className="flex items-center gap-3">
                <SiWhatsapp size={16} className="text-[#D9B77A] shrink-0" />
                <a
                  href="https://wa.me/917349549367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F2EC]/60 hover:text-[#D9B77A] text-sm transition-colors"
                >
                  +91 73495 49367
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#D9B77A] shrink-0" />
                <a
                  href="mailto:hello@varanamholidays.in"
                  className="text-[#F5F2EC]/60 hover:text-[#D9B77A] text-sm transition-colors"
                >
                  hello@varanamholidays.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#34433D] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[#F5F2EC]/45 text-xs">
          <p>&copy; {new Date().getFullYear()} Varanam Tour and Holidays. All rights reserved. Don't worry when you travel with Varanam.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#D9B77A] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#D9B77A] transition-colors">Terms</a>
            <span className="text-[#D9B77A]">Made with Excellence in India</span>
          </div>
        </div>
        <div className="pt-3 text-center text-[#F5F2EC]/30 text-xs">
          Website crafted by M N · <a href="tel:+919353995417" className="hover:text-[#F5F2EC]/60 transition-colors">9353995417</a>
        </div>
      </div>
    </footer>
  );
}

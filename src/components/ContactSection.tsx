import { FadeIn } from "./FadeIn";
import { ContactButton } from "./ContactButton";
import { LiveProjectButton } from "./LiveProjectButton";
import { Phone, MapPin, Clock, Instagram, Star, Award, ShieldAlert, Heart } from "lucide-react";

export function ContactSection() {
  const currentYear = new Date().getFullYear();

  const handleBookNow = () => {
    window.dispatchEvent(new CustomEvent("open-booking"));
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pt-24 pb-12 overflow-hidden select-none w-full"
    >
      {/* Cinematic grid overlay & neon blurs */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[90vw] h-[40vh] bg-gradient-to-t from-[#B600A8]/10 via-[#7621B0]/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
        
        {/* Title */}
        <FadeIn y={30} delay={0}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            Contact
          </h2>
        </FadeIn>

        {/* Dynamic Contact Card Block */}
        <FadeIn y={30} delay={0.15}>
          <div className="w-full text-center max-w-2xl mx-auto space-y-8 select-text">
            <p
              className="font-medium text-[#D7E2EA]/90 leading-relaxed text-balance"
              style={{ fontSize: "clamp(1rem, 1.8vw, 1.35rem)" }}
            >
              Ready for a fresh look? Contact Barber Lounge by Anwar in Casablanca and book your next grooming session.
            </p>

            {/* Structured Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-12 text-left">
              {/* Telephone */}
              <a
                href="tel:0520020305"
                className="group flex items-center gap-4 p-5 rounded-3xl border border-white/10 bg-[#D7E2EA]/5 transition-all duration-300 hover:border-[#B600A8]/40 hover:bg-neutral-900/60"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white bg-[#000]/20 group-hover:bg-[#B600A8] group-hover:text-white transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#D7E2EA]/40 font-bold block tracking-widest">
                    Call Salon
                  </span>
                  <span className="font-bold text-white text-base tracking-wide">
                    05 20 02 03 05
                  </span>
                </div>
              </a>

              {/* Address */}
              <a
                href="https://maps.google.com/?q=Rue+Taha+Hussein,+Casablanca+20050"
                target="_blank"
                rel="noopener noreferrer referrer"
                className="group flex items-center gap-4 p-5 rounded-3xl border border-white/10 bg-[#D7E2EA]/5 transition-all duration-300 hover:border-[#7621B0]/40 hover:bg-neutral-900/60"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white bg-[#000]/20 group-hover:bg-[#7621B0] group-hover:text-white transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#D7E2EA]/40 font-bold block tracking-widest">
                    Rue Taha Hussein
                  </span>
                  <span className="font-bold text-white text-sm tracking-tight">
                    Casablanca 20050
                  </span>
                </div>
              </a>

              {/* Opening Status */}
              <div className="flex items-center gap-4 p-5 rounded-3xl border border-white/10 bg-[#D7E2EA]/5 hover:bg-neutral-900/40 transition-colors">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-indigo-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#D7E2EA]/40 font-bold block tracking-widest">
                    Today's Schedule
                  </span>
                  <span className="font-bold text-[#D7E2EA] text-sm">
                    Open · Closes 9:30 PM
                  </span>
                </div>
              </div>

              {/* Rating Showcase */}
              <div className="flex items-center gap-4 p-5 rounded-3xl border border-white/10 bg-[#D7E2EA]/5 hover:bg-neutral-900/40 transition-colors">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-amber-400">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#D7E2EA]/40 font-bold block tracking-widest">
                    Google Rating
                  </span>
                  <span className="font-bold text-white text-sm">
                    4.8 ★ · 469 reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Core Action CTAs inside foot wrapper */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8">
              {/* Primary Call Action */}
              <ContactButton label="Call Now" onClick={() => window.open("tel:0520020305")} className="w-full sm:w-auto" />
              
              {/* Main Booking Pop-trigger */}
              <button 
                onClick={handleBookNow}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border-2 border-white/15 hover:border-white text-white font-medium uppercase tracking-widest text-xs transition-all cursor-pointer hover:bg-white/5 active:scale-95"
              >
                Schedule Online
              </button>

              {/* Secondary Instagram Action */}
              <LiveProjectButton label="Instagram" href="https://instagram.com" className="w-full sm:w-auto" />
            </div>
          </div>
        </FadeIn>

        {/* Humble, respectful footer line (No telemetry - highly clean & minimalist) */}
        <div className="mt-28 pt-8 w-full border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-[11px] uppercase tracking-widest text-[#D7E2EA]/40 font-semibold gap-3">
          <div className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-[#B600A8]" />
            <span>© {currentYear} Barber Lounge by Anwar. Casablanca.</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Rue Taha Hussein, Casablanca 20050</span>
            <span className="hidden md:inline">|</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </section>
  );
}

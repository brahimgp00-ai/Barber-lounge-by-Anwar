import { FadeIn } from "./FadeIn";
import { AnimatedText } from "./AnimatedText";
import { ContactButton } from "./ContactButton";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center items-center bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden select-none"
    >
      {/* Decorative Blur and Spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] bg-neutral-900/40 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating Decorative 3D Elements positioned absolutely */}
      {/* 1. Top-left decorative */}
      <div className="absolute top-[5%] left-[2%] sm:left-[3%] md:left-[5%] z-10 pointer-events-none">
        <FadeIn x={-80} y={0} delay={0.1} duration={0.9}>
          <div className="w-[120px] sm:w-[160px] md:w-[210px] transform -rotate-6 transition-transform duration-500 hover:rotate-3 hover:scale-105 pointer-events-auto">
            <img
              src="https://images.unsplash.com/photo-1593702295094-aea22597af65?q=80&w=600&auto=format&fit=crop"
              alt="Floating Detail Clipper"
              className="w-full h-auto rounded-3xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.6)] border border-[#D7E2EA]/15"
            />
            {/* Soft inner glow overlay */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
          </div>
        </FadeIn>
      </div>

      {/* 2. Bottom-left decorative */}
      <div className="absolute bottom-[6%] left-[3%] sm:left-[5%] md:left-[8%] z-10 pointer-events-none">
        <FadeIn x={-80} y={0} delay={0.25} duration={0.9}>
          <div className="w-[100px] sm:w-[140px] md:w-[180px] transform rotate-12 transition-transform duration-500 hover:rotate-0 hover:scale-105 pointer-events-auto">
            <img
              src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop"
              alt="Floating Detail Shaving Kit"
              className="w-full h-auto rounded-3xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.6)] border border-[#D7E2EA]/15"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
          </div>
        </FadeIn>
      </div>

      {/* 3. Top-right decorative */}
      <div className="absolute top-[5%] right-[2%] sm:right-[3%] md:right-[5%] z-10 pointer-events-none">
        <FadeIn x={80} y={0} delay={0.15} duration={0.9}>
          <div className="w-[120px] sm:w-[160px] md:w-[210px] transform rotate-6 transition-transform duration-500 hover:-rotate-3 hover:scale-105 pointer-events-auto">
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop"
              alt="Floating Detail Scissors"
              className="w-full h-auto rounded-3xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.6)] border border-[#D7E2EA]/15"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
          </div>
        </FadeIn>
      </div>

      {/* 4. Bottom-right decorative */}
      <div className="absolute bottom-[6%] right-[3%] sm:right-[5%] md:right-[8%] z-10 pointer-events-none">
        <FadeIn x={80} y={0} delay={0.3} duration={0.9}>
          <div className="w-[130px] sm:w-[170px] md:w-[220px] transform -rotate-12 transition-transform duration-500 hover:rotate-0 hover:scale-105 pointer-events-auto">
            <img
              src="https://images.unsplash.com/photo-1605497746445-97d1b0a9eadc?q=80&w=600&auto=format&fit=crop"
              alt="Floating Barber Lotion"
              className="w-full h-auto rounded-3xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.6)] border border-[#D7E2EA]/15"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
          </div>
        </FadeIn>
      </div>

      {/* Core Center Block Content */}
      <div className="relative flex flex-col justify-center items-center text-center z-10 max-w-4xl mx-auto">
        
        {/* Animated Heading */}
        <FadeIn y={40} delay={0} duration={0.8}>
          <h2 className="hero-heading font-black uppercase tracking-tight text-center leading-none select-none mb-10 sm:mb-14 md:mb-16"
              style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            About us
          </h2>
        </FadeIn>

        {/* Character-by-character reveals */}
        <div className="flex items-center justify-center text-center w-full max-w-[720px] select-none text-balance mb-16 sm:mb-20 md:mb-24">
          <AnimatedText
            text="Barber Lounge by Anwar is a premium barber shop in Casablanca known for clean fades, sharp grooming, professional service, and a welcoming team. With a strong reputation, 4.8 rating, and 469 reviews, the lounge delivers a clean, chic, and polished grooming experience for clients who care about quality and style."
            className="font-medium text-center leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.45rem)" }}
          />
        </div>

        {/* Booking CTA trigger */}
        <FadeIn y={20} delay={0.3} duration={0.8}>
          <div className="flex justify-center items-center">
            <ContactButton label="Book Now" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

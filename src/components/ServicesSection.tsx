import { FadeIn } from "./FadeIn";
import { ArrowRight, Sparkles } from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "haircut",
    num: "01",
    name: "Haircut",
    description: "Clean, modern haircuts shaped to your face, style, and lifestyle, with attention to detail from consultation to finish.",
    price: "200 DH",
    duration: "45 min",
  },
  {
    id: "fade",
    num: "02",
    name: "Skin Fade",
    description: "Sharp fades and blended transitions designed for a fresh, polished look with precise lines and smooth finishing.",
    price: "250 DH",
    duration: "45 min",
  },
  {
    id: "beard",
    num: "03",
    name: "Beard Styling",
    description: "Beard trimming, shaping, and grooming that defines your features and keeps your look clean, structured, and confident.",
    price: "120 DH",
    duration: "30 min",
  },
  {
    id: "manicure",
    num: "04",
    name: "Manicure & Pedicure",
    description: "Professional hand and foot care designed to complete the grooming experience with comfort, hygiene, and refined detail.",
    price: "300 DH",
    duration: "60 min",
  },
  {
    id: "grooming",
    num: "05",
    name: "Grooming Deluxe Experience",
    description: "A complete barber lounge experience built around a welcoming team, cleanliness, quality service, and a premium atmosphere with hot towel service.",
    price: "450 DH",
    duration: "90 min",
  },
];

export function ServicesSection() {
  const handleServiceClick = (serviceId: string) => {
    // Fire event to open modal with pre-selected service
    window.dispatchEvent(
      new CustomEvent("open-booking", { detail: { service: serviceId } })
    );
  };

  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-10 w-full"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Title */}
        <FadeIn y={30} delay={0}>
          <h2
            className="font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28 text-[#0C0C0C]"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            Services
          </h2>
        </FadeIn>

        {/* Services List wrapper */}
        <div className="w-full border-t border-[#0C0C0C]/15">
          {SERVICES_DATA.map((service, i) => (
            <FadeIn key={service.id} y={30} delay={i * 0.1}>
              <div
                onClick={() => handleServiceClick(service.id)}
                className="group relative flex flex-col md:flex-row items-start md:items-center justify-between py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 transition-all duration-300 hover:bg-neutral-50 px-4 md:px-6 cursor-pointer select-none"
              >
                {/* Horizontal item grid: Left number, Right Details */}
                <div className="flex flex-row items-center md:items-baseline gap-6 sm:gap-10 md:gap-16 w-full md:w-3/4">
                  {/* Big Number */}
                  <div
                    className="font-black text-[#0C0C0C]/10 group-hover:text-[#0C0C0C] transition-colors duration-400 leading-none"
                    style={{ fontSize: "clamp(2.5rem, 8vw, 110px)" }}
                  >
                    {service.num}
                  </div>

                  <div className="flex flex-col gap-2">
                    {/* Name */}
                    <div className="flex items-center gap-3">
                      <h3
                        className="font-black uppercase tracking-tight text-[#0C0C0C] transition-transform duration-300 group-hover:translate-x-2"
                        style={{ fontSize: "clamp(1.1rem, 2vw, 1.85rem)" }}
                      >
                        {service.name}
                      </h3>
                      {i === 4 && (
                        <span className="inline-flex items-center gap-1 bg-[#7621B0]/10 text-[#7621B0] font-black text-[9px] uppercase px-2 py-0.5 rounded-full select-none">
                          <Sparkles className="w-2.5 h-2.5" />
                          Deluxe Promo
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p
                      className="font-light text-neutral-600 leading-relaxed max-w-2xl text-left"
                      style={{ fontSize: "clamp(0.85rem, 1.5vw, 1.15rem)" }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Right Side: Pricing and CTAs */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-1/4 mt-4 md:mt-0 pt-4 md:pt-0 border-t border-dashed border-[#0C0C0C]/10 md:border-none">
                  {/* Price info & Duration details */}
                  <div className="text-right md:text-right">
                    <p className="font-extrabold text-[1.4rem] sm:text-[1.6rem] text-[#0C0C0C]">
                      {service.price}
                    </p>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 font-bold block">
                      {service.duration}
                    </span>
                  </div>

                  {/* Visual Arrow link */}
                  <div className="w-12 h-12 rounded-full border border-[#0C0C0C]/15 flex items-center justify-center text-[#0C0C0C] group-hover:bg-[#0C0C0C] group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

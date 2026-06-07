import { FadeIn } from "./FadeIn";
import { Star, MessageSquareQuote } from "lucide-react";

interface ReviewCard {
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
}

const REVIEWS_DATA: ReviewCard[] = [
  {
    name: "Yassir El Atrassi",
    role: "Regular Customer",
    rating: 5,
    text: "Excellent service and great professionalism — a true artist. Perfect manicure and pedicure. Highly recommended.",
    date: "2 weeks ago",
  },
  {
    name: "Kemal Khillo",
    role: "Verified Client",
    rating: 5,
    text: "The service provided was very successful. Highly skilled barbers, neat tools, and dynamic welcoming environment. Good luck and see you next time.",
    date: "1 month ago",
  },
  {
    name: "Keith Carter",
    role: "International Traveler",
    rating: 5,
    text: "Thanks for the best haircut in the world. Even in New York, I haven't gotten such a good haircut. Anwar and the team are absolutely top tier.",
    date: "3 months ago",
  },
];

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-24 sm:py-32 overflow-hidden select-none w-full"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <FadeIn y={30} delay={0}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 text-[#D7E2EA]"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            Reviews
          </h2>
        </FadeIn>

        {/* Editorial Trust / Stats row above cards */}
        <FadeIn y={30} delay={0.15}>
          <div className="w-full grid grid-cols-3 gap-4 md:gap-8 max-w-4xl border-b border-[#D7E2EA]/15 pb-10 mb-16 text-center">
            {/* Stat 1 */}
            <div>
              <p className="text-3xl sm:text-5xl md:text-6xl font-black text-rose-50 tracking-tight flex items-center justify-center gap-1">
                4.8 <Star className="w-6 h-6 sm:w-10 sm:h-10 text-amber-400 fill-current" />
              </p>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold block mt-2">
                Overall Rating
              </span>
            </div>

            {/* Stat 2 */}
            <div>
              <p className="text-3xl sm:text-5xl md:text-6xl font-black text-rose-50 tracking-tight">
                469
              </p>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold block mt-2">
                Happy Reviews
              </span>
            </div>

            {/* Stat 3 */}
            <div>
              <p className="text-3xl sm:text-5xl md:text-6xl font-black text-rose-50 tracking-tight text-white">
                CASA
              </p>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold block mt-2">
                Location
              </span>
            </div>
          </div>
        </FadeIn>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
          {REVIEWS_DATA.map((rev, i) => (
            <FadeIn key={i} y={30} delay={0.2 + i * 0.1}>
              <div
                className="relative h-full flex flex-col justify-between border border-[#D7E2EA]/20 rounded-[32px] sm:rounded-[40px] bg-[#D7E2EA]/5 backdrop-blur-md p-6 sm:p-8 hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/45 transition-all duration-300 group"
              >
                {/* Decorative Quote Icon */}
                <MessageSquareQuote className="absolute top-6 right-6 w-8 h-8 text-[#D7E2EA]/10 transition-colors group-hover:text-[#B600A8]/30 pointer-events-none" />

                {/* Stars and feedback */}
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, stIdx) => (
                      <Star key={stIdx} className="w-4 h-4 fill-current text-amber-400" />
                    ))}
                  </div>

                  <p className="font-medium text-sm sm:text-base leading-relaxed text-[#D7E2EA]/90 select-text">
                    "{rev.text}"
                  </p>
                </div>

                {/* Card footer details */}
                <div className="border-t border-[#D7E2EA]/10 pt-4 mt-8 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-extrabold text-white text-sm tracking-tight capitalize select-text">
                      {rev.name}
                    </h4>
                    <span className="opacity-40 font-semibold">{rev.role}</span>
                  </div>
                  <span className="opacity-30 italic">{rev.date}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

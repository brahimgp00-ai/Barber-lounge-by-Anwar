interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  service?: string;
  className?: string;
}

export function ContactButton({
  label = "Book Now",
  onClick,
  service,
  className = "",
}: ContactButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    // Fire event to open the shared booking modal
    window.dispatchEvent(
      new CustomEvent("open-booking", {
        detail: { service: service || "" },
      })
    );
  };

  return (
    <button
      id={`btn-book-${label.toLowerCase().replace(/\s+/g, "-")}`}
      onClick={handleClick}
      style={{
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
      }}
      className={`relative inline-flex items-center justify-center rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#FFFFFF] border-2 border-transparent transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer group ${className}`}
    >
      {/* 2px white outline with -3px offset represented as an absolute inner ring */}
      <span className="absolute inset-[3px] rounded-full border border-[#FFFFFF]/60 pointer-events-none transition-opacity duration-300 group-hover:border-[#FFFFFF]/90" />
      <span className="relative z-10">{label}</span>
    </button>
  );
}

interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function LiveProjectButton({
  label = "Instagram",
  href,
  onClick,
  className = "",
}: LiveProjectButtonProps) {
  const styles = `
    inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] 
    text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 
    text-sm sm:text-base transition-all duration-300 hover:bg-[#D7E2EA]/10 
    hover:scale-[1.02] active:scale-[0.98] cursor-pointer
  `;

  if (href) {
    return (
      <a
        id={`btn-live-${label.toLowerCase().replace(/\s+/g, "-")}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer referrer"
        className={`${styles} ${className}`}
      >
        {label}
      </a>
    );
  }

  return (
    <button
      id={`btn-live-${label.toLowerCase().replace(/\s+/g, "-")}`}
      onClick={onClick}
      className={`${styles} ${className}`}
    >
      {label}
    </button>
  );
}

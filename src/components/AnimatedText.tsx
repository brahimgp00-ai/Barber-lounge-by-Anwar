import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: any;
}

export function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });

  const chars = Array.from(text);

  return (
    <p ref={containerRef} style={style} className={`${className} flex flex-wrap justify-center select-none`}>
      {chars.map((char, index) => (
        <SingleChar
          key={index}
          char={char}
          index={index}
          total={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

interface SingleCharProps {
  key?: any;
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function SingleChar({ char, index, total, progress }: SingleCharProps) {
  // Gracefully transition character opacity across the text length
  const startRange = Math.max(0, (index / total) - 0.15);
  const endRange = Math.min(1, (index / total) + 0.15);

  const opacity = useTransform(
    progress,
    [0, startRange, endRange, 1],
    [0.2, 0.2, 1, 1]
  );

  return (
    <span className="relative inline-block whitespace-pre">
      <span className="opacity-0">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

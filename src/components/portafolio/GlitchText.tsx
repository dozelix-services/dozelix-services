import { useState, useEffect, type ElementType, type CSSProperties } from "react";

interface GlitchTextProps {
  text: string;
  tag?: ElementType;
  className?: string;
  style?: CSSProperties;
}

export function GlitchText({
  text,
  tag: Tag = "span",
  className = "",
  style = {},
}: GlitchTextProps) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Tag className={`relative inline-block ${className}`} style={style}>
      {text}
      {glitch && (
        <>
          <span
            className="absolute top-0 left-[2px] mix-blend-screen opacity-80"
            style={{
              color: "#00b4d8",
              clipPath: "inset(20% 0 60% 0)",
            }}
            aria-hidden="true"
          >
            {text}
          </span>
          <span
            className="absolute top-0 -left-[2px] mix-blend-screen opacity-70"
            style={{
              color: "#e63946",
              clipPath: "inset(60% 0 10% 0)",
            }}
            aria-hidden="true"
          >
            {text}
          </span>
        </>
      )}
    </Tag>
  );
}

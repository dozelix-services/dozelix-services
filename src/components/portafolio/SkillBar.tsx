import { useState, useEffect, useRef } from "react";

interface SkillBarProps {
  label: string;
  level: number;
}

export function SkillBar({ label, level }: SkillBarProps) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setAnimated(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="font-mono text-sm text-foreground">{label}</span>
      </div>
      <div className="h-[3px] bg-border rounded-[1px] overflow-hidden">
        <div
          className="h-full rounded-[1px] transition-all duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{
            width: animated ? `${level}%` : "0%",
            background: "linear-gradient(90deg, #00ff41, #00e5ff)",
          }}
        />
      </div>
    </div>
  );
}

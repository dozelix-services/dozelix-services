import { Globe, ShoppingCart, Code2, Zap, CalendarCheck, Check } from "lucide-react"

export function HeroDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full max-w-[460px] select-none"
    >
      {/* SVG pattern backdrop — dots + blob en paleta tierra */}
      <svg
        viewBox="0 0 460 380"
        className="absolute inset-0 h-full w-full text-primary/25 dark:text-primary/10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.2" fill="currentColor" />
          </pattern>
          <linearGradient id="hero-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <rect width="460" height="380" rx="28" fill="url(#hero-dots)" opacity="0.7" />
        {/* blob orgánico */}
        <path
          d="M40 120 Q 110 20 230 70 T 410 120 T 380 300 Q 260 360 140 310 T 40 120 Z"
          fill="url(#hero-grad)"
          stroke="hsl(var(--primary) / 0.35)"
          strokeWidth="1.2"
        />
        {/* wavy line sutil */}
        <path
          d="M20 260 Q 120 220 220 260 T 440 250"
          stroke="hsl(var(--primary) / 0.35)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Card glass principal — simula browser mock */}
      <div className="relative glass-strong rounded-3xl p-3 shadow-[0_12px_40px_rgba(0,0,0,0.10)] animate-glass-float dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
        {/* Browser header */}
        <div className="flex items-center justify-between rounded-2xl bg-card border border-border px-4 py-2.5 dark:bg-card/40 dark:border-white/15">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-yellow-400/80" />
            <span className="size-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">dozelix.cl — Preview</span>
          <span className="size-6 rounded-lg bg-primary/15 border border-primary/20" />
        </div>

        {/* Icon rows + skeleton */}
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-primary/10 border border-primary/15 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-card border border-border text-primary shadow-sm dark:border-white/20">
              <Globe className="size-5" />
            </div>
            <span className="text-[11px] font-bold text-foreground">Landing</span>
            <span className="h-1.5 w-10 rounded-full bg-foreground/15" />
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-card/50 border border-border dark:border-white/15 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-card border border-border text-primary shadow-sm dark:border-white/20">
              <ShoppingCart className="size-5" />
            </div>
            <span className="text-[11px] font-bold text-foreground">E-commerce</span>
            <span className="h-1.5 w-10 rounded-full bg-muted" />
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-card/50 border border-border dark:border-white/15 p-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-card border border-border text-primary shadow-sm dark:border-white/20">
              <Code2 className="size-5" />
            </div>
            <span className="text-[11px] font-bold text-foreground">Sistema</span>
            <span className="h-1.5 w-10 rounded-full bg-muted" />
          </div>
        </div>

        {/* Skeleton bars */}
        <div className="mt-3 space-y-2 rounded-2xl bg-card border border-border p-4 dark:bg-card/30 dark:border-white/15">
          <div className="flex items-center gap-2">
            <Zap className="size-3.5 text-foreground" />
            <span className="h-2 w-24 rounded-full bg-foreground/10" />
            <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-green-700 dark:text-green-600">
              <Check className="size-3" /> SEO ok
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted" />
          <div className="h-2 w-3/4 rounded-full bg-muted/70" />
          <div className="flex gap-1.5 pt-1">
            <span className="h-6 w-20 rounded-full bg-primary/20 border border-primary/20" />
            <span className="h-6 w-16 rounded-full bg-card border border-border dark:border-white/20" />
          </div>
        </div>

        {/* Footer mini */}
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-card border border-border px-4 py-2.5 dark:bg-card/30 dark:border-white/10">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <CalendarCheck className="size-3.5 text-primary" /> 5-10 días hábiles
          </span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-foreground">
            <Check className="size-3 text-primary" /> Aparece en Google.cl
          </span>
        </div>
      </div>

      {/* Badge flotante secundario */}
      <div className="absolute -bottom-3 -left-2 flex items-center gap-2 rounded-2xl bg-card border border-border px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:bg-card/50 dark:border-white/20">
        <span className="size-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs font-semibold text-foreground">Tú controlas todo</span>
      </div>
    </div>
  )
}

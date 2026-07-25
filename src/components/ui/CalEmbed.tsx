"use client"

import { useEffect, useState } from "react"
import Cal from "@calcom/embed-react"

interface CalEmbedProps {
  calLink?: string
}

export function CalEmbed({ calLink = "dozelix/reunion" }: CalEmbedProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    function update() {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light")
    }
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="w-full min-h-[500px] rounded-2xl overflow-hidden border border-border/80 shadow-sm">
      <Cal
        calLink={calLink}
        style={{ width: "100%", height: "600px", overflow: "scroll" }}
        config={{ layout: "month_view", theme }}
      />
    </div>
  )
}

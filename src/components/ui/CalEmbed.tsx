"use client"

import { BookerEmbed } from "@calcom/atoms"

interface CalEmbedProps {
  eventSlug?: string
  username?: string
}

export function CalEmbed({
  eventSlug = "reunion",
  username = "diavel-0jnv6d",
}: CalEmbedProps) {
  return (
    <div className="w-full min-h-[500px] rounded-2xl overflow-hidden border border-border/80 shadow-sm">
      <BookerEmbed
        eventSlug={eventSlug}
        username={username}
        view="MONTH_VIEW"
      />
    </div>
  )
}

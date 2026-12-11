"use client"

import { useState, useEffect } from 'react'

type Props = {
  text: string
  speed?: number
  onDone?: () => void
}

export function TypeWriter({ text, speed = 40, onDone }: Props) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Respetar reduced motion: mostrar texto completo sin animación
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayed(text)
      setDone(true)
      onDone?.()
      return
    }
    let i = 0
    setDisplayed('')
    setDone(false)
    // Optimizado móvil: avanzar 2 chars por tick → mitad de re-renders
    const step = 2
    const interval = setInterval(() => {
      i += step
      if (i >= text.length) {
        setDisplayed(text)
        clearInterval(interval)
        setDone(true)
        onDone?.()
      } else {
        setDisplayed(text.slice(0, i))
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, onDone])

  // Durante la animación el texto completo vive en sr-only (una sola lectura
  // para AT); la capa visible es aria-hidden para no anunciar cada tick.
  // Un fantasma invisible con el texto completo ocupa el flujo y reserva
  // desde el primer frame la altura final: el tipeo ya no estira la página.
  if (done) {
    return <span>{text}</span>
  }
  return (
    <span className="relative block">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {displayed}
        <span className="inline-block w-[10px] h-[1em] bg-primary ml-0.5 animate-blink" />
      </span>
    </span>
  )
}

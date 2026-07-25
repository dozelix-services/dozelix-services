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
    let i = 0
    setDisplayed('')
    setDone(false)
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
        onDone?.()
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, onDone])

  return (
    <span>
      {displayed}
      {!done && (
        <span className="inline-block w-[10px] h-[1em] bg-primary ml-0.5 animate-blink" />
      )}
    </span>
  )
}

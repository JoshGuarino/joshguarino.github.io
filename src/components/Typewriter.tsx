import { useEffect, useState } from 'react'
import { usePrefersReducedMotion, useInView } from '../hooks/useMotion'

type TypewriterProps = {
  text: string
  speed?: number
}

export function Typewriter({ text, speed = 50 }: TypewriterProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(true)
  const reduced = usePrefersReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView || reduced || count >= text.length) return
    const timer = window.setTimeout(() => setCount((value) => value + 1), speed)
    return () => window.clearTimeout(timer)
  }, [inView, reduced, count, text, speed])

  const visible = reduced ? text.length : count
  const typing = visible < text.length

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, visible)}
        <span className={typing ? 'ml-0.5 animate-pulse' : 'hidden'}>▍</span>
      </span>
    </span>
  )
}

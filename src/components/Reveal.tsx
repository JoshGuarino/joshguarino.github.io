import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/useMotion'

type RevealProps = {
  children: ReactNode
  delay?: number
  /** When false, the content stays hidden until `show` becomes true. */
  show?: boolean
  className?: string
}

export function Reveal({ children, delay = 0, show = true, className = '' }: RevealProps) {
  const reduced = usePrefersReducedMotion()
  const shown = reduced || show

  return (
    <div
      style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
      className={`transition-opacity duration-1000 ease-out ${shown ? 'opacity-100' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import { usePrefersReducedMotion, useInView } from '../hooks/useMotion'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(true)
  const reduced = usePrefersReducedMotion()
  const shown = reduced || inView

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
      className={`transition-opacity duration-700 ease-out ${shown ? 'opacity-100' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { Typewriter } from './Typewriter'

type SectionProps = {
  id: string
  command: string
  title: string
  children: ReactNode
}

export function Section({ id, command, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-surface-800">
      <div className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm text-primary-500">
            <span className="text-surface-400">~ $ </span>
            <Typewriter text={command} />
          </p>
          <Reveal delay={300}>
            <h2 className="mt-2 mb-10 text-3xl font-bold tracking-tight">{title}</h2>
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

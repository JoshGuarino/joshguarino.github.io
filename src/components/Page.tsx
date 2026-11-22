import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { Typewriter } from './Typewriter'

type PageProps = {
  command: string
  title: string
  children: ReactNode
}

export function Page({ command, title, children }: PageProps) {
  const [typed, setTyped] = useState(false)

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col justify-center px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <Link to="/" className="inline-block font-mono text-base text-surface-400 hover:text-primary-400">
          ← cd ~
        </Link>
        <p className="mt-6 font-mono text-base text-primary-500">
          <span className="text-surface-400">~ $ </span>
          <Typewriter text={command} onComplete={() => setTyped(true)} />
        </p>
        <Reveal show={typed} delay={200}>
          <h2 className="mt-3 mb-12 text-4xl font-bold tracking-tight">{title}</h2>
          {children}
        </Reveal>
      </div>
    </div>
  )
}

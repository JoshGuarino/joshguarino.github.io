import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../content'
import { Reveal } from '../components/Reveal'
import { Typewriter } from '../components/Typewriter'

export function Home() {
  const firstName = profile.name.split(' ')[0]
  const [typed, setTyped] = useState(false)

  return (
    <section className="flex min-h-[calc(100vh-9rem)] flex-col justify-center px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <p className="font-mono text-base text-primary-500">
          <span className="text-surface-400">~ $ </span>
          <Typewriter text="whoami" onComplete={() => setTyped(true)} />
        </p>
        <Reveal show={typed} delay={200}>
          <div className="mt-6 space-y-6">
            <h1 className="text-6xl leading-[1.05] font-bold tracking-tight md:text-8xl">
              Hi, I'm{' '}
              <span className="bg-linear-to-r from-primary-400 via-secondary-400 to-tertiary-400 bg-clip-text text-transparent">
                {firstName}
              </span>{' '}
              <span className="text-primary-500">⌁</span>
            </h1>
            <p className="max-w-3xl text-2xl text-surface-300 md:text-3xl">{profile.headline}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/projects" className="btn preset-filled-primary-500">
                View projects
              </Link>
              <Link to="/contact" className="btn preset-outlined-surface-500">
                Contact me
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

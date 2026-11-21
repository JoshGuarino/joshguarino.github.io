import { profile } from '../content'
import { Reveal } from './Reveal'
import { Typewriter } from './Typewriter'

export function Hero() {
  const firstName = profile.name.split(' ')[0]

  return (
    <section id="top" className="px-6 pt-20 pb-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm text-primary-500">
          <span className="text-surface-400">~ $ </span>
          <Typewriter text="whoami" />
        </p>
        <Reveal delay={400}>
          <div className="mt-6 space-y-6">
            <h1 className="text-5xl leading-[1.05] font-bold tracking-tight md:text-7xl">
              Hi, I'm{' '}
              <span className="bg-linear-to-r from-primary-400 via-secondary-400 to-tertiary-400 bg-clip-text text-transparent">
                {firstName}
              </span>{' '}
              <span className="text-primary-500">⌁</span>
            </h1>
            <p className="max-w-2xl text-xl text-surface-300 md:text-2xl">{profile.headline}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#projects" className="btn preset-filled-primary-500">
                View projects
              </a>
              <a href={`mailto:${profile.email}`} className="btn preset-outlined-surface-500">
                Email me
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

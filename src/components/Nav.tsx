import { siGithub } from 'simple-icons'
import { Coffee, Mail } from 'lucide-react'
import { profile } from '../content'
import { ThemeSwitcher } from './ThemeSwitcher'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-800 bg-surface-950/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-3 md:px-10">
        <div className="flex items-center gap-6">
          <a href="#top" aria-label={profile.name} className="shrink-0">
            <img
              src="/phoenix.jpg"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover ring-2 ring-primary-500/40"
            />
          </a>
          <ul className="hidden gap-1 text-sm lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="btn hover:preset-tonal text-surface-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="btn-icon hover:preset-tonal"
          >
            <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
              <path d={siGithub.path} />
            </svg>
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="btn-icon hover:preset-tonal">
            <Mail className="size-5" aria-hidden="true" />
          </a>
          <a
            href={profile.buyMeACoffee}
            target="_blank"
            rel="noreferrer"
            aria-label="Buy me a coffee"
            className="btn-icon hover:preset-tonal"
          >
            <Coffee className="size-5" aria-hidden="true" />
          </a>
          <div className="ml-2">
            <ThemeSwitcher />
          </div>
        </div>
      </nav>
    </header>
  )
}

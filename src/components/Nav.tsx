import { siGithub } from 'simple-icons'
import { Coffee, Mail } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { profile } from '../content'
import { ThemeSwitcher } from './ThemeSwitcher'

const links = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-800 bg-surface-950/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-3 md:px-10">
        <div className="flex items-center gap-6">
          <NavLink to="/" aria-label={profile.name} className="shrink-0">
            <img
              src="/phoenix.jpg"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover ring-2 ring-primary-500/40"
            />
          </NavLink>
          <ul className="hidden gap-1 text-sm lg:flex">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `btn text-surface-300 hover:preset-tonal ${isActive ? 'preset-tonal' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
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
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="btn-icon hover:preset-tonal"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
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

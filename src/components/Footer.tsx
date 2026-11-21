import { profile } from '../content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-surface-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10">
        <nav className="flex flex-wrap items-center gap-6 text-sm">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-surface-300 hover:text-primary-400">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="text-surface-300 hover:text-primary-400">
            Email
          </a>
          <a
            href={profile.buyMeACoffee}
            target="_blank"
            rel="noreferrer"
            className="text-surface-300 hover:text-primary-400"
          >
            Buy me a coffee ☕
          </a>
        </nav>
        <p className="text-sm text-surface-400">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  )
}

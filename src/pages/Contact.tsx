import { profile } from '../content'
import { Page } from '../components/Page'

const links = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Buy me a coffee ☕', href: profile.buyMeACoffee },
]

export function Contact() {
  return (
    <Page command="./contact --email" title="Let's talk">
      <div className="flex flex-col items-start gap-6">
        <p className="text-xl text-surface-300">Always happy to connect.</p>
        <a
          href={`mailto:${profile.email}`}
          className="text-3xl font-bold text-primary-400 hover:underline md:text-4xl"
        >
          {profile.email}
        </a>
        <nav className="flex flex-wrap gap-6 text-lg">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-surface-300 hover:text-primary-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </Page>
  )
}

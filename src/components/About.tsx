import { profile } from '../content'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" command="cat about.md" title="About">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-surface-300 md:col-span-3">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <img
            src={`https://skillicons.dev/icons?i=${profile.skills.join(',')}&theme=dark`}
            alt={`Tech stack: ${profile.skills.join(', ')}`}
            className="h-10 w-auto max-w-full pt-4"
          />
        </div>
        <dl className="grid content-start gap-4 md:col-span-2">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="card preset-filled-surface-100-900 flex items-baseline gap-4 border border-surface-700 p-6"
            >
              <dd className="text-4xl font-bold text-primary-400">{stat.value}</dd>
              <dt className="text-sm text-surface-400">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

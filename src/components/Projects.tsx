import { profile, projects } from '../content'
import { Section } from './Section'

export function Projects() {
  return (
    <Section id="projects" command="ls projects/" title="Projects">
      {projects.length === 0 ? (
        <p className="text-surface-400">
          Projects couldn't be loaded for this build. See them all on{' '}
          <a href={profile.github} className="text-primary-400 underline underline-offset-4">
            GitHub
          </a>
          .
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="card preset-filled-surface-100-900 group flex flex-col gap-4 border border-surface-700 p-6 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono font-semibold text-primary-400 group-hover:underline">{project.name}</h3>
                <span className="text-xs text-surface-400">★ {project.stars}</span>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-surface-300">
                {project.description || 'No description yet.'}
              </p>
              {project.language && <span className="badge preset-tonal-primary w-fit">{project.language}</span>}
            </a>
          ))}
        </div>
      )}

      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-block text-sm text-primary-400 hover:underline"
      >
        View all on GitHub →
      </a>
    </Section>
  )
}

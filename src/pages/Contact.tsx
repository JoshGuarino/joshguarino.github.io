import { profile } from '../content'
import { Page } from '../components/Page'

export function Contact() {
  return (
    <Page command="./contact --email" title="Let's talk">
      <div className="flex flex-col items-start gap-4">
        <p className="text-xl text-surface-300">Always happy to connect.</p>
        <a
          href={`mailto:${profile.email}`}
          className="text-3xl font-bold text-primary-400 hover:underline md:text-4xl"
        >
          {profile.email}
        </a>
      </div>
    </Page>
  )
}

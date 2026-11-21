import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'src/generated/content.json')

async function readContent(name) {
  return matter(await readFile(resolve(root, 'content', name), 'utf8'))
}

const profileFile = await readContent('profile.md')
const projectsFile = await readContent('projects.md')

const profile = {
  ...profileFile.data,
  bio: profileFile.content
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim()),
}

const username = new URL(profile.github).pathname.split('/').filter(Boolean)[0]
const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function fetchProjects() {
  const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
    headers,
  })
  if (!response.ok) throw new Error(`GitHub API responded ${response.status}`)
  const repos = await response.json()

  return projectsFile.data.featured.flatMap((name) => {
    const repo = repos.find((candidate) => candidate.name === name)
    if (!repo) {
      console.warn(`Featured repo not found on GitHub: ${name}`)
      return []
    }
    return [
      {
        name: repo.name,
        url: repo.html_url,
        description: repo.description ?? '',
        language: repo.language ?? '',
        stars: repo.stargazers_count,
      },
    ]
  })
}

let projects
try {
  projects = await fetchProjects()
} catch (error) {
  if (process.env.CI) throw error
  console.warn(`Skipping GitHub projects: ${error.message}`)
  projects = []
}

await mkdir(dirname(output), { recursive: true })
await writeFile(output, `${JSON.stringify({ profile, projects }, null, 2)}\n`)
console.log(`Wrote ${projects.length} projects to src/generated/content.json`)

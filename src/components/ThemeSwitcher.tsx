import { useEffect, useState } from 'react'
import { ChevronDown, Palette } from 'lucide-react'
import { defaultTheme, themes, type ThemeId } from '../data/themes'

const storageKey = 'theme'

function isThemeId(value: string | null): value is ThemeId {
  return themes.some((theme) => theme.id === value)
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const stored = localStorage.getItem(storageKey)
    return isThemeId(stored) ? stored : defaultTheme
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(storageKey, theme)
  }, [theme])

  return (
    <label className="flex items-center gap-2 text-sm text-surface-400">
      <Palette className="size-4" aria-hidden="true" />
      <span className="sr-only">Color theme</span>
      <span className="relative">
        <select
          className="select h-10 w-auto appearance-none py-0 pr-9 pl-3 text-sm"
          value={theme}
          onChange={(event) => setTheme(event.target.value as ThemeId)}
        >
          {themes.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
      </span>
    </label>
  )
}

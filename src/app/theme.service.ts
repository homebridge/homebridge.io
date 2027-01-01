import { Injectable, signal } from '@angular/core'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

/**
 * Light or dark. The small script in index.html sets the first one before the
 * page is drawn. It follows the computer until the person uses the switch, and
 * from then on their own choice.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  public readonly theme = signal<Theme>(
    document.documentElement.getAttribute('data-bs-theme') === 'dark'
      ? 'dark'
      : 'light',
  )

  constructor() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
      if (!this.hasChoice()) {
        this.set(matches ? 'dark' : 'light')
      }
    })
  }

  toggle(): void {
    this.set(this.theme() === 'dark'
      ? 'light'
      : 'dark')
    try {
      localStorage.setItem(STORAGE_KEY, this.theme())
    } catch {
      // No storage, such as in a strict private window: the choice is for this visit only
    }
  }

  private set(theme: Theme): void {
    document.documentElement.setAttribute('data-bs-theme', theme)
    this.theme.set(theme)
  }

  private hasChoice(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null
    } catch {
      return false
    }
  }
}

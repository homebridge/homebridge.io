import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core'
import { RouterLink } from '@angular/router'
import { FaIconComponent } from '@fortawesome/angular-fontawesome'
import { faDiscord, faGithub, faReddit } from '@fortawesome/free-brands-svg-icons'
import { faBars, faMoon, faXmark } from '@fortawesome/free-solid-svg-icons'

import { SITES } from '../links'
import { ThemeService } from '../theme.service'

@Component({
  selector: 'app-header',
  imports: [FaIconComponent, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class HeaderComponent {
  themeService = inject(ThemeService)

  public readonly faBars = faBars
  public readonly faMoon = faMoon
  public readonly faXmark = faXmark

  public readonly sites = SITES
  public readonly communityLinks = [
    { label: 'GitHub', icon: faGithub, href: 'https://github.com/homebridge' },
    { label: 'Discord', icon: faDiscord, href: 'https://discord.gg/kqNCe2D' },
    { label: 'Reddit', icon: faReddit, href: 'https://www.reddit.com/r/homebridge/' },
  ]

  /** Only for a small screen. On a wide one the links are always there. */
  public readonly menuOpen = signal(false)

  public readonly themeLabel = computed(() =>
    this.themeService.theme() === 'dark'
      ? 'Switch to light mode'
      : 'Switch to dark mode',
  )

  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton')

  onEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false)
      this.menuButton().nativeElement.focus()
    }
  }
}

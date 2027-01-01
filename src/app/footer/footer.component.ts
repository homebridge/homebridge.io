import { ChangeDetectionStrategy, Component } from '@angular/core'

import { SITES } from '../links'

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  public readonly currentYear = new Date().getFullYear()

  public readonly links = [
    ...SITES,
    { label: 'GitHub', href: 'https://github.com/homebridge' },
    { label: 'Discord', href: 'https://discord.gg/kqNCe2D' },
    { label: 'Reddit', href: 'https://www.reddit.com/r/homebridge/' },
  ]
}

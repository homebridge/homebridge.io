import { ViewportScroller } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { RouterOutlet } from '@angular/router'

import { FooterComponent } from './footer/footer.component'
import { HeaderComponent } from './header/header.component'

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  constructor() {
    // The top bar stays on the screen, so a link to a part of a page stops below it. --header-height is 64px
    inject(ViewportScroller).setOffset([0, 64])
  }

  skipToPage(event: Event): void {
    // A normal link to #content goes to the home page, because of the base address in index.html
    event.preventDefault()
    document.getElementById('content')?.focus()
  }
}

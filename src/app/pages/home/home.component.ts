import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { RouterLink } from '@angular/router'
import { FaIconComponent } from '@fortawesome/angular-fontawesome'
import { faDiscord, faGithub, faReddit } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faCheck, faCode, faHouseSignal, faLightbulb, faMagnifyingGlass, faMobileScreen } from '@fortawesome/free-solid-svg-icons'

import { InstallGuidesComponent } from '../../install-guides/install-guides.component'
import { ThemeService } from '../../theme.service'

@Component({
  selector: 'app-home',
  imports: [
    FaIconComponent,
    FormsModule,
    InstallGuidesComponent,
    RouterLink,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  themeService = inject(ThemeService)

  public readonly faArrowRight = faArrowRight
  public readonly faCheck = faCheck
  public readonly faMagnifyingGlass = faMagnifyingGlass

  public readonly searchInput = signal('')

  public readonly steps = [
    {
      icon: faLightbulb,
      title: 'Your devices',
      text: 'Lights, cameras, thermostats, robot vacuums and more, also when they do not support HomeKit.',
    },
    {
      icon: faHouseSignal,
      title: 'Homebridge',
      text: 'Runs on a small computer at home. A plugin for each brand connects your devices to it.',
    },
    {
      icon: faMobileScreen,
      title: 'Your apps',
      text: 'Use your devices in the Home app on iPhone, iPad, Mac and Apple Watch, and ask Siri.',
    },
  ]

  public readonly plugins = [
    { label: 'UniFi Protect', href: 'https://github.com/hjdhjd/homebridge-unifi-protect#readme' },
    { label: 'Ring', href: 'https://github.com/dgreif/ring/tree/main/packages/homebridge-ring#readme' },
    { label: 'Hue / deCONZ (Zigbee)', href: 'https://github.com/ebaauw/homebridge-hue#readme' },
    { label: 'Nest', href: 'https://github.com/chrisjshull/homebridge-nest#readme' },
    { label: 'Govee', href: 'https://github.com/homebridge-plugins/homebridge-govee#readme' },
    { label: 'TP-Link Kasa Smart Home', href: 'https://github.com/plasticrake/homebridge-tplink-smarthome#readme' },
    { label: 'SwitchBot', href: 'https://github.com/OpenWonderLabs/homebridge-switchbot#readme' },
    { label: 'Belkin Wemo', href: 'https://github.com/homebridge-plugins/homebridge-wemo#readme' },
  ]

  public readonly uiFeatures = [
    'Install, set up and update plugins',
    'See how your Homebridge server is doing on the status page',
    'View and control your accessories',
    'Run each plugin on its own, in a child bridge',
    'Back up and restore your setup',
  ]

  public readonly community = [
    {
      icon: faDiscord,
      title: 'Discord',
      text: 'Ask for help and talk with other users.',
      href: 'https://discord.gg/kqNCe2D',
    },
    {
      icon: faReddit,
      title: 'Reddit',
      text: 'Read questions and share your setup.',
      href: 'https://www.reddit.com/r/homebridge/',
    },
    {
      icon: faGithub,
      title: 'GitHub',
      text: 'See the code, and report a problem.',
      href: 'https://github.com/homebridge',
    },
    {
      icon: faCode,
      title: 'Developer docs',
      text: 'Learn how to make your own plugin.',
      href: 'https://developers.homebridge.io',
    },
  ]

  search(): void {
    const text = this.searchInput().trim()
    if (text) {
      window.open(
        `https://www.npmjs.com/search?q=${encodeURIComponent(`keywords:homebridge-plugin ${text}`)}`,
        '_blank',
      )
    }
  }
}

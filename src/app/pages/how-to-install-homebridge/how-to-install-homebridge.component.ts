import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'

import { InstallGuidesComponent } from '../../install-guides/install-guides.component'

@Component({
  selector: 'app-how-to-install-homebridge',
  imports: [InstallGuidesComponent, RouterLink],
  templateUrl: './how-to-install-homebridge.component.html',
  styleUrl: './how-to-install-homebridge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowToInstallHomebridgeComponent {}

import type { Routes } from '@angular/router'

import { HomeComponent } from './pages/home/home.component'
import { HowToInstallHomebridgeComponent } from './pages/how-to-install-homebridge/how-to-install-homebridge.component'
import { OfficialRaspberryPiImageComponent } from './pages/official-raspberry-pi-image/official-raspberry-pi-image.component'

export const routes: Routes = [
  {
    path: '',
    title: 'Homebridge',
    component: HomeComponent,
  },
  {
    path: 'how-to-install-homebridge',
    title: 'How to install Homebridge',
    component: HowToInstallHomebridgeComponent,
  },
  {
    path: 'raspberry-pi-image',
    title: 'Homebridge Raspberry Pi image',
    component: OfficialRaspberryPiImageComponent,
  },
  {
    path: '**',
    redirectTo: '/',
  },
]

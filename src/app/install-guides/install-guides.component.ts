import { ChangeDetectionStrategy, Component } from '@angular/core'
import { FaIconComponent } from '@fortawesome/angular-fontawesome'
import { faApple, faDocker, faLinux, faRaspberryPi, faWindows } from '@fortawesome/free-brands-svg-icons'
import { faDesktop, faHardDrive, faServer } from '@fortawesome/free-solid-svg-icons'

const WIKI = 'https://github.com/homebridge/homebridge/wiki'
const DOCKER_WIKI = 'https://github.com/homebridge/docker-homebridge/wiki'

/** One card for each system, with the links to its guides. */
@Component({
  selector: 'app-install-guides',
  imports: [FaIconComponent],
  templateUrl: './install-guides.component.html',
  styleUrl: './install-guides.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InstallGuidesComponent {
  public readonly systems = [
    {
      name: 'Raspberry Pi',
      icon: faRaspberryPi,
      guides: [
        { label: 'Homebridge image for an SD card', href: 'https://github.com/homebridge/homebridge-raspbian-image/wiki/Getting-Started' },
        { label: 'Install on Raspberry Pi OS', href: `${WIKI}/Install-Homebridge-on-Raspbian` },
      ],
    },
    {
      name: 'Linux',
      icon: faLinux,
      guides: [
        { label: 'Debian or Ubuntu', href: `${WIKI}/Install-Homebridge-on-Debian-or-Ubuntu-Linux` },
        { label: 'Red Hat, CentOS or Fedora', href: `${WIKI}/Install-Homebridge-on-Red-Hat%2C-CentOS-or-Fedora-Linux` },
        { label: 'Arch or Manjaro', href: `${WIKI}/Install-Homebridge-on-Arch-Linux` },
      ],
    },
    {
      name: 'Docker',
      icon: faDocker,
      guides: [
        { label: 'Docker on Linux', href: `${WIKI}/Install-Homebridge-on-Docker` },
        { label: 'Unraid', href: `${DOCKER_WIKI}/Homebridge-on-Unraid` },
        { label: 'TrueNAS Scale', href: `${DOCKER_WIKI}/Homebridge-on-TrueNAS-Scale-24.10-or-later` },
      ],
    },
    {
      name: 'macOS',
      icon: faApple,
      guides: [
        { label: 'Install on macOS', href: `${WIKI}/Install-Homebridge-on-macOS` },
        { label: 'Virtual machine', href: `${WIKI}/Install-Homebridge-on-Virtual-Machine` },
      ],
    },
    {
      name: 'Windows',
      icon: faWindows,
      guides: [
        { label: 'Virtual machine (recommended)', href: `${WIKI}/Install-Homebridge-on-Virtual-Machine` },
        { label: 'Install on Windows 10 or 11', href: `${WIKI}/Install-Homebridge-on-Windows-10` },
      ],
    },
    {
      name: 'Synology',
      icon: faHardDrive,
      guides: [
        { label: 'Synology DSM 7', href: `${WIKI}/Install-Homebridge-on-Synology-DSM` },
      ],
    },
    {
      name: 'QNAP',
      icon: faServer,
      guides: [
        { label: 'Homebridge Manager for QNAP', href: 'https://developers.homebridge.io/qnap-homebridge-manager/' },
        { label: 'Container Station', href: `${DOCKER_WIKI}/Homebridge-on-QNAP` },
      ],
    },
    {
      name: 'Other systems',
      icon: faDesktop,
      guides: [
        { label: 'Guides from the community', href: `${WIKI}/Other-Platforms` },
      ],
    },
  ]
}

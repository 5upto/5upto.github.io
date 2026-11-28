import aiBuilderSvg from '../assets/icons/power-platform/AIBuilder_scalable.svg?raw'
import dataverseSvg from '../assets/icons/power-platform/Dataverse_scalable.svg?raw'
import powerAppsSvg from '../assets/icons/power-platform/PowerApps_scalable.svg?raw'
import powerAutomateSvg from '../assets/icons/power-platform/PowerAutomate_scalable.svg?raw'
import powerBiSvg from '../assets/icons/power-platform/PowerBI.svg?raw'
import powerPagesSvg from '../assets/icons/power-platform/PowerPages_scalable.svg?raw'
import powerPlatformSvg from '../assets/icons/power-platform/PowerPlatform_scalable.svg?raw'
import sharePointSvg from '../assets/icons/power-platform/SharePoint.svg?raw'

import { InlineSvgIcon, type CustomIconProps } from './inlineSvgIcon'

export type { CustomIconProps }

export function AIBuilderIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={aiBuilderSvg} {...props} />
}

export function DataverseIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={dataverseSvg} {...props} />
}

export function PowerAppsIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={powerAppsSvg} {...props} />
}

export function PowerAutomateIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={powerAutomateSvg} {...props} />
}

export function PowerBiIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={powerBiSvg} {...props} />
}

export function PowerPagesIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={powerPagesSvg} {...props} />
}

export function PowerPlatformIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={powerPlatformSvg} {...props} />
}

export function SharePointIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={sharePointSvg} {...props} />
}

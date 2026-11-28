import microsoftSqlServerSvg from '../assets/icons/microsoft/MicrosoftSqlServer.svg?raw'

import { InlineSvgIcon, type CustomIconProps } from './inlineSvgIcon'

export function MicrosoftSqlServerIcon(props: CustomIconProps) {
  return <InlineSvgIcon source={microsoftSqlServerSvg} {...props} />
}

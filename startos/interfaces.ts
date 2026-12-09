import { i18n } from './i18n'
import { sdk } from './sdk'
import { gatewayInterfaceId, mainHostId, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const multi = sdk.MultiHost.of(effects, mainHostId)
  const origin = await multi.bindPort(uiPort, { protocol: 'http' })
  const gateway = sdk.createInterface(effects, {
    name: i18n('Gateway'),
    id: gatewayInterfaceId,
    description: i18n(
      'Serves your nsites. Add your own domains here; point each one with a CNAME at <npub>.<gateway domain>.',
    ),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  return [await origin.export([gateway])]
})

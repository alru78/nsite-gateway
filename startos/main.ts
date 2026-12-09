import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { DATA_DIR, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting nsite gateway'))
  const store = await storeJson.read().const(effects)
  if (!store) throw new Error(i18n('store.json not found'))

  const env: Record<string, string> = {
    NSITE_HOST: '0.0.0.0',
    NSITE_PORT: String(uiPort),
    NOSTR_RELAYS: store.relays.join(','),
    LOOKUP_RELAYS: store.lookupRelays.join(','),
    BLOSSOM_SERVERS: store.blossomServers.join(','),
    CACHE_PATH: `${DATA_DIR}/cache`,
    BLOB_CACHE_DIR: `${DATA_DIR}/blobs`,
  }
  if (store.publicDomain) env.PUBLIC_DOMAIN = store.publicDomain

  const sub = await sdk.SubContainer.of(
    effects,
    { imageId: 'nsite' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: DATA_DIR,
      readonly: false,
    }),
    'nsite-sub',
  )

  return sdk.Daemons.of(effects).addDaemon('gateway', {
    subcontainer: sub,
    exec: { command: sdk.useEntrypoint(), env },
    ready: {
      display: i18n('nsite gateway'),
      fn: () =>
        sdk.healthCheck.checkWebUrl(
          effects,
          `http://127.0.0.1:${uiPort}/health`,
          {
            successMessage: i18n('The gateway is responding'),
            errorMessage: i18n('The gateway is not responding'),
          },
        ),
    },
    requires: [],
  })
})

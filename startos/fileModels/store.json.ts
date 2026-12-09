import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  DEFAULT_BLOSSOM,
  DEFAULT_LOOKUP_RELAYS,
  DEFAULT_RELAYS,
} from '../utils'

const shape = z.looseObject({
  relays: z.array(z.string()).catch(DEFAULT_RELAYS),
  lookupRelays: z.array(z.string()).catch(DEFAULT_LOOKUP_RELAYS),
  blossomServers: z.array(z.string()).catch(DEFAULT_BLOSSOM),
  publicDomain: z.string().nullable().catch(null),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: '/store.json' },
  shape,
)

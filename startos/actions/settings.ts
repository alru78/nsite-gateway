import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  DEFAULT_BLOSSOM,
  DEFAULT_LOOKUP_RELAYS,
  DEFAULT_RELAYS,
} from '../utils'
const { InputSpec, Value, List } = sdk

const inputSpec = InputSpec.of({
  relays: Value.list(
    List.text(
      {
        name: i18n('Relays'),
        description: i18n(
          "Relays used to find site manifests (in addition to each publisher's own relays).",
        ),
        default: DEFAULT_RELAYS,
      },
      {
        placeholder: 'wss://relay.example.com',
        patterns: [
          {
            regex: '^wss?://\\S+$',
            description: i18n('Must be a wss:// or ws:// URL'),
          },
        ],
      },
    ),
  ),
  lookupRelays: Value.list(
    List.text(
      {
        name: i18n('Lookup Relays'),
        description: i18n(
          "Relays used to look up publishers' relay lists (kind 10002) and Blossom server lists (kind 10063).",
        ),
        default: DEFAULT_LOOKUP_RELAYS,
      },
      {
        placeholder: 'wss://purplepag.es',
        patterns: [
          {
            regex: '^wss?://\\S+$',
            description: i18n('Must be a wss:// or ws:// URL'),
          },
        ],
      },
    ),
  ),
  blossomServers: Value.list(
    List.text(
      {
        name: i18n('Blossom Servers'),
        description: i18n(
          "Blossom servers tried for files (in addition to the servers named in each site's manifest). Put your own server first.",
        ),
        default: DEFAULT_BLOSSOM,
      },
      {
        placeholder: 'https://blossom.example.com',
        patterns: [
          {
            regex: '^https?://\\S+$',
            description: i18n('Must be an https:// or http:// URL'),
          },
        ],
      },
    ),
  ),
  publicDomain: Value.text({
    name: i18n('Gateway Domain'),
    description: i18n(
      "The gateway's own hostname (without https://), e.g. gw.example.com. Sites are then reachable as <npub>.gw.example.com. Leave empty if you only use custom domains.",
    ),
    default: null,
    required: false,
    placeholder: 'gw.example.com',
  }),
})

export const gatewaySettings = sdk.Action.withInput(
  'gateway-settings',
  {
    name: i18n('Gateway Settings'),
    description: i18n('Relays, Blossom servers and the gateway domain.'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  inputSpec,
  async () => {
    const s = await storeJson.read().once()
    return {
      relays: s?.relays ?? DEFAULT_RELAYS,
      lookupRelays: s?.lookupRelays ?? DEFAULT_LOOKUP_RELAYS,
      blossomServers: s?.blossomServers ?? DEFAULT_BLOSSOM,
      publicDomain: s?.publicDomain || null,
    }
  },
  async ({ effects, input }) => {
    const dom = (input.publicDomain || '')
      .trim()
      .replace(/^https?:\/\//, '')
      .replace(/\/+$/, '')
    await storeJson.merge(effects, {
      relays: input.relays.filter(Boolean),
      lookupRelays: input.lookupRelays.filter(Boolean),
      blossomServers: input.blossomServers
        .filter(Boolean)
        .map((u) => u.replace(/\/+$/, '')),
      publicDomain: dom || null,
    })
  },
)

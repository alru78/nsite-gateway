export const DEFAULT_LANG = 'en_US'

const dict = {
  Gateway: 0,
  'Serves your nsites. Add your own domains here; point each one with a CNAME at <npub>.<gateway domain>.': 1,
  'Starting nsite gateway': 2,
  'store.json not found': 3,
  'nsite gateway': 4,
  'The gateway is responding': 5,
  'The gateway is not responding': 6,
  Relays: 7,
  "Relays used to find site manifests (in addition to each publisher's own relays).": 8,
  'Must be a wss:// or ws:// URL': 9,
  'Lookup Relays': 10,
  "Relays used to look up publishers' relay lists (kind 10002) and Blossom server lists (kind 10063).": 11,
  'Blossom Servers': 12,
  "Blossom servers tried for files (in addition to the servers named in each site's manifest). Put your own server first.": 13,
  'Must be an https:// or http:// URL': 14,
  'Gateway Domain': 15,
  "The gateway's own hostname (without https://), e.g. gw.example.com. Sites are then reachable as <npub>.gw.example.com. Leave empty if you only use custom domains.": 16,
  'Gateway Settings': 17,
  'Relays, Blossom servers and the gateway domain.': 18,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict

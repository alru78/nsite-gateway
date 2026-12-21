import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.9.2:0',
  releaseNotes: {
    en_US:
      'Security update: nsite-gateway 3.9.2 on Deno 2.9.9, which fixes a use-after-free in JSON.parse() (CVE-2026-143945). New default relay relay.btcforplebs.com instead of nos.lol for new installs (existing settings are kept). Clearer service description.',
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})

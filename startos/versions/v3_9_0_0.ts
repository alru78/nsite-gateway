import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const v3_9_0_0 = VersionInfo.of({
  version: '3.9.0:0',
  releaseNotes: { en_US: 'First package of nsite-gateway 3.9.0.' },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

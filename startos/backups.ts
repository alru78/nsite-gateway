import { sdk } from './sdk'

// The main volume only holds the blob/event cache; settings live in the startos volume.
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('startos'),
)

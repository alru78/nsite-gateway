import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'nsite-gateway',
  title: 'nsite Gateway',
  license: 'MIT',
  packageRepo: 'https://github.com/alru78/nsite-gateway-startos',
  upstreamRepo: 'https://github.com/hzrd149/nsite-gateway',
  marketingUrl: 'https://github.com/hzrd149/nsite-gateway',
  donationUrl: null,
  description: { short, long },
  volumes: ['main', 'startos'],
  images: {
    nsite: {
      source: {
        dockerBuild: { workdir: './docker', dockerfile: './docker/Dockerfile' },
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})

# nsite Gateway for StartOS

<a href="https://registry.ruxit.tech"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/badges/start9-badge-dark.svg"><img src="docs/badges/start9-badge-light.svg" alt="Available on Start9" height="64"></picture></a>

StartOS package of [nsite-gateway](https://github.com/hzrd149/nsite-gateway) by hzrd149 (MIT).

An **nsite** is a static website whose file list is a signed Nostr event (kind 15128 / 35128) and whose files live on Blossom servers. This gateway turns nsites into normal HTTPS websites: it finds the site manifest on Nostr relays, fetches the files from Blossom, verifies every file against the signed manifest and caches it on disk.

## What the package does

- Runs nsite-gateway **3.9.0** (built from the tagged upstream release) as one service with one web interface (**Gateway**, port 3000).
- **Actions → Gateway Settings**: relays, lookup relays, Blossom servers (put your own first) and the optional gateway domain.
- Backups contain the settings only; the blob/event cache is rebuilt automatically.


## Publishing a site

The gateway only *serves* nsites. Publishing (uploading the files and signing the site manifest) happens outside StartOS with a command-line tool. There is no web UI for it yet.

1. Create a Nostr key for the site (or use your own) and keep the secret key safe.
2. If your Blossom server only accepts whitelisted uploaders (e.g. route96), add the site's public key there first.
3. Publish a folder with [nsyte](https://github.com/sandwichfarm/nsyte):

   ```sh
   nsyte deploy ./site --sec <nsec or hex> \
     -s https://blossom.example.com,https://blossom.primal.net \
     -r wss://relay.btcforplebs.com,wss://relay.primal.net
   ```

   nsyte uploads every file to the Blossom servers and publishes the signed manifest to the relays. The manifest lists those servers and relays publicly.
4. The site is then reachable as `<npub>.<gateway domain>` and, with the DNS setup below, under your own domain.

Alternatives: [nsite-cli](https://www.npmjs.com/package/nsite-cli), or [nsite-action](https://github.com/sandwichfarm/nsite-action) to publish from a GitHub repository on every push.

## Serving a site under your own domain

nsite-gateway resolves a custom domain through its CNAME record: the CNAME target must start with the publisher's `npub`.

Example for `site.example.com`, published by `npub1…` (gateway domain `gw.example.com`):

1. In StartOS, add `site.example.com` as a public domain on the **Gateway** interface (for example through StartTunnel). StartOS issues the Let's Encrypt certificate.
2. In DNS (no proxy):
   - `site.example.com` **CNAME** `npub1….gw.example.com`
   - `npub1….gw.example.com` **A**/**AAAA** → the same public address as your StartOS domains

No wildcard record is needed: every site gets its own domain on the interface.

Note: if the CNAME is behind a DNS proxy (for example Cloudflare's orange cloud), the CNAME is hidden and the gateway answers "Invalid address". Negative DNS answers can stay cached for up to ~30 minutes after fixing it.

## Signing keys

Releases of this package are built and published by alru. Before installing or sideloading, you can check that a package really comes from me by comparing these keys with what StartOS shows ("Signed by …") and with my registry:

- Package signing key ("ruxal dev"): `MCowBQYDK2VwAyEACZyk904M4JBxEoxrntL0ILlHg7kGpiLaqlLAmynjQtw=`
- Registry identity / publisher ("alruy 3.0"): `MCowBQYDK2VwAyEAQv8QqVtwaRg36J++2kXy2+FAk9t+Ghphce8oVmYMpGM=`

The registry at https://registry.ruxit.tech lists the same signer (`start-cli -r https://registry.ruxit.tech registry admin signer list`). The keys are also published on my Nostr profile (alru@ruxit.tech). If any of these places shows a different key, don't install the package and let me know.

## Status

Verified so far:

- x86_64 package built with start-sdk 5.0.0 and start-cli 3.0.0
- installed on StartOS 0.4.3 (x86_64), serving an nsite under a custom domain via StartTunnel, files fetched from a self-hosted Blossom server

Not yet tested: the aarch64 build, backup/restore, updates between package versions.

## Build

```sh
npm install
make x86   # or: make arm, make (both)
```

The resulting `nsite-gateway_<arch>.s9pk` can be sideloaded in StartOS (System → Sideload), or with `start-cli package install --sideload <file>` on the server.

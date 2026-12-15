# nsite Gateway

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

## Setting up the gateway

1. In **Actions → Gateway Settings**, put your own Blossom server first in *Blossom Servers*, and add your relays.
2. Optional: set a *Gateway Domain* (e.g. `gw.example.com`). Sites are then reachable as `<npub>.gw.example.com`.
3. For a site under its own domain (e.g. `site.example.com`):
   - add `site.example.com` as a public domain on the **Gateway** interface (StartOS issues the certificate),
   - in DNS, create `site.example.com` **CNAME** `<npub>.gw.example.com`, and an A/AAAA record for `<npub>.gw.example.com` pointing at the same address.
   The gateway reads the publisher's npub from the CNAME target.
   Keep these records unproxied (e.g. Cloudflare's grey cloud): a proxied CNAME is hidden, and the gateway then answers "Invalid address".

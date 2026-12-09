# nsite Gateway

1. In **Actions → Gateway Settings**, put your own Blossom server first in *Blossom Servers*, and add your relays.
2. Optional: set a *Gateway Domain* (e.g. `gw.example.com`). Sites are then reachable as `<npub>.gw.example.com`.
3. For a site under its own domain (e.g. `site.example.com`):
   - add `site.example.com` as a public domain on the **Gateway** interface (StartOS issues the certificate),
   - in DNS, create `site.example.com` **CNAME** `<npub>.gw.example.com`, and an A/AAAA record for `<npub>.gw.example.com` pointing at the same address.
   The gateway reads the publisher's npub from the CNAME target.

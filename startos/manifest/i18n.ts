export const short = {
  en_US:
    'Serve nsites (static websites on Nostr and Blossom) under your own domains',
}

export const long = {
  en_US:
    'nsite-gateway serves nsites: static websites whose file list is a signed Nostr event and whose files live on Blossom servers. Each site is reached as npub1….gw.example.com (its npub as a subdomain of the gateway domain), or under your own domain with a CNAME record pointing at that name. Files are fetched from Blossom, verified against the signed manifest and cached on disk.',
}

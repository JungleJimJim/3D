# Jungle Jim's Store and 3D Portfolio

A dependency-free, GitHub Pages-ready storefront for Background People products.

## Local preview

Run `preview.ps1`, or serve this folder with any local web server. Do not open
`index.html` directly when testing YouTube: YouTube requires an HTTP origin for
embedded playback and rejects `file:///` pages with player error 153.

## Publish on GitHub Pages

1. Upload the contents of this folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, then select `main` and `/ (root)`.

## Update the catalog

Edit `products.js`. Counts, filters, cards, search results, and categories update automatically.

Products link to Gumroad for authoritative licensing, pricing and checkout. To refresh the public Gumroad catalog and all five Sketchfab collections, run:

```powershell
node .\scripts\update-live-data.mjs
```

The updater follows every current public results page, refreshes product prices and thumbnails, updates each model roster, and rebuilds the shared model metadata file with descriptions, tags, thumbnails, vertex counts and triangle counts. Review the generated changes before publishing.

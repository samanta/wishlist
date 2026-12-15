# Wishlist

A diary-style wishlist, built with Astro and published on GitHub Pages.

## Add a wish

Make a folder in `src/content/wishes/` with your photos and an `index.md`:

```md
---
title: Wobbly candle holder
category: home
added: 2027-01-20
want: Something like this
photos:
  - src: ./photo.jpg
    alt: What the photo shows
    caption: Seen in a shop window
notes:
  - Any size
links:
  - label: See one like it
    url: https://example.com
---

Why I like it.
```

Wishes are shuffled on every visit, so the order never means anything. `added` is just a record of when you wrote it down.
Only `title`, `category` and `added` are required.
For a moving GIF, add a `still:` picture under its `src` for people who prefer less motion.
Add `got: true` when it has been gifted and the title gets crossed out.

Categories and their colours are in `src/categories.ts`. Restart the preview after adding a category. Shops are in `src/content/shops.yaml`, and sizes are in `src/sizes.ts`.

## Run it

`npm install`, then `npm run dev`. Every push to `main` publishes the site.

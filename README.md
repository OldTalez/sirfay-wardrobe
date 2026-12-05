# SirFay Wardrobe

Shopping list for SirFay: https://sirfay-wardrobe.essienkennedy503.workers.dev (opens offline after the first visit). The old GitHub Pages address (oldtalez.github.io/sirfay-wardrobe) is retired (Board, 2026-12-05); unpublish it in the repo's Settings, Pages.

Hosting (Board, 2026-12-05): on Cloudflare as a Worker (`wrangler.jsonc`, `cloudflare/`). The app files are packed into the Worker; `data.json` and `photos/*.json` are fetched live from this repo's `main` branch, so a save from a phone shows up with no redeploy. Deploy: `npx wrangler deploy`.

- `index.html`: the app. It loads `data.json` (the list) and `photos/<id>.json` (each item's photos).
- Phones with a GitHub key (Add, "Save changes to the website") save ticks, prices, items and photos here by
  themselves; everyone else gets them the next time they open the link. Changes merge item by item, newest wins.

A copy of these files is kept in the vault at `Mackenzie Enterprise/SirFay Wardrobe/` and updated from here every
15 minutes by the "Vault repo sync" task (see `Company/Tools/repo-sync/README.md` in the vault). Don't edit that copy;
change the wardrobe from the website or in this repo.

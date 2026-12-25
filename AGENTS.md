<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Shopper data (cart, wishlist) is read and written only through `src/lib/store.ts` — one module to swap when a backend is added.
- Catalogue lives in `src/lib/products.ts`; prices and shipping rules in `src/lib/pricing.ts` — keeps business values out of components.
- Colours, fonts and shadows are tokens in `src/styles.css` (`coral`, `sun`, `mint`, `lavender`, `cream`, `charcoal`; `display`, `eyebrow`, `shell` utilities) — no hard-coded colour values in components.
- Collection pages (shop, women, men, accessories, new arrivals) render through `src/components/CollectionPage.tsx` — one layout for every listing.
- The session is read only through `useAccount()` in `src/lib/account.ts`, the app's single auth subscriber; signed-in pages live under `src/routes/_authenticated/` — one place decides who is signed in.

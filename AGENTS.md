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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Landing page sticky bottom bar shows only after the hero CTA scrolls above the viewport (scroll listener, not IntersectionObserver, which misses jumps). Why: hero must stay unobstructed on mobile.
- Desktop hero video width is capped using the viewport height while keeping its 16:9 ratio; desktop-only spacing keeps booking and rating above the fold without changing the mobile layout.
- The root route is a dedicated brand homepage; the service funnel lives at `/my-ads-system` and the webinar at `/webinar`, with both funnel routes sharing the landing-page component. This preserves the conversion funnel while the root route tells the broader brand story.
- Webinar schedule, price and registration destination use one browser-safe configuration object so the hero, FAQs and sticky footer cannot drift; leave checkout unavailable until a real registration URL is supplied.
- Shared landing-page sections use a common responsive spacing utility, and webinar footer text/actions use a two-column mobile grid to avoid wrapping into a tall banner.

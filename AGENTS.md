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

## Project rules

- Keep portfolio transactions client-side; persist only validated non-personal appointment fields. Contact, newsletter and gift-recipient inputs stay ephemeral. Why: demonstrate conversion flows without collecting data or taking payments.
- Booking rules (hours, slots, validation) live in src/lib/booking.ts with tests in src/test/booking.test.ts. Why: keep logic pure and testable apart from UI.
- Centralize sample contact details, pricing, input schemas and calendar serialization in src/lib/salon-experience.ts. Why: keep cross-page business rules consistent and testable.
- Restore browser bookings through the pure storage parser, never a JSON type cast. Why: damaged storage must not crash the booking page or restore extra fields.
- Serve requested fonts through project-hosted asset pointers and @font-face CSS. Why: avoid new dependencies and third-party font requests.
- Sitemap URLs derive from the router's explicit staticData.sitemap decisions; omit fallback lastmod values. Why: keep public-page discovery accurate without invented timestamps.

- Store new generated media through asset pointers and use a shared comparison control for transformations. Why: keep imagery lightweight and keyboard-accessible.
- Keep booking as a five-step client-side wizard, with shared validation and atomic replacement on reschedule. Why: preserve collision rules and retain the original booking until the replacement is valid.
- Retain the verified published origin in sitemap and canonical metadata until the hosting URL is actually changed. Why: a brand rename does not create a new domain.

# Wedding Invitation Studio — Kavindi & Dineth (Maho, 2027)

An interactive, bilingual (**English / සිංහල**) digital wedding invitation showcase crafted in Next.js 16, Tailwind CSS v4, and Framer Motion. Built for couples and wedding planners to preview **6 distinct physical-stationery & editorial craft modes** live from the top navbar switcher and lock in their selected style when sharing with guests.

## Live URL

- **Production:** https://kavindi-dineth-invitation.vercel.app

## The 6 Selectable Craft Modes (`?style=`)

| Mode | Query Parameter | Signature Craft & Physical Interaction |
| :--- | :--- | :--- |
| **Kandyan Pearl** *(Default)* | `?style=kandyan-pearl` | Pearlescent ivory cardstock, antique-gold quarter mandalas, silver filigree Kandyan couple medallion, 3D wax-seal envelope unfold, and cross-browser 3D front-to-back card flip |
| **35mm Contact Sheet** | `?style=film-folio` | Archival baryta gallery print plate with Kodak Portra 400 / Ilford HP5 35mm film sprocket strip switcher (`01A Portrait`, `02A Venue`, `03A RSVP`) and fullscreen Darkroom Loupe |
| **Vellum Gatefold** | `?style=vellum-gatefold` | 3D frosted translucent vellum double-doors strapped with a linen belly band and olive-bronze wax seal over a blind-debossed Yapahuwa arch + 3 stepped pocketfold insert tabs |
| **Ceylon Botanical Press** | `?style=ceylon-botanical` | 3 hand-torn deckled oatmeal-paper cards pinned by a metallic brass paperclip with bespoke Araliya & lotus herbarium watercolor and tactile deck-shuffle physics |
| **Maho Express Ticket** | `?style=maho-express` | 1950s Ceylon Heritage Railway First-Class pass (`MAHO JCT → FOREVER`) with guilloché border filigree, semicircular perforation notches, and animated conductor hole-punch & validation ink stamp |
| **The Wayamba Gazette** | `?style=wayamba-gazette` | Matte European newsprint broadsheet with monochrome lead photography, 2-column drop-cap story, 3D page turn, and scissor-border Cut-Out Reply Coupon |

## Guest Personalization & Share Links

- `?style=<id>` — Open directly into any of the 6 craft modes.
- `?lock=1` — Hide the top navbar style switcher for final guest distribution.
- `?to=Amashi%20(Ama)` — Personalize the recipient name on the card/envelope.
- `?seats=4` — Customize the guest's reserved seat count (`1–6`).
- `?open=1` — Skip the closed envelope/gatefold intro for immediate preview.

Example guest-ready link:
```text
https://kavindi-dineth-invitation.vercel.app/?style=maho-express&to=Amashi%20(Ama)&lock=1
```

## Local Development

```bash
npm install
npm run dev
```

Build & lint check:
```bash
npm run lint && npm run build
```

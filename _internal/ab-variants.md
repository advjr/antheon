# Tour operator CRM dashboard: hero headline variants

Page: `tour-operator-crm-dashboard.htm` (hero `<h1 id="hero-title">`). Keep the eyebrow, subhead, CTA and cover the same so the headline is the only change.

| Variant | Headline | Angle |
|---|---|---|
| A (live) | See your whole tour business on one screen | Outcome. Matches the blog title and cover image ("Working from one screen"). |
| B | Stop chasing five tools to know how your tours are doing | Pain. Mirrors the "I ask five people for updates" language. |
| C | Bookings, enquiries and payments. One live screen. | Literal. Names the three things owners track most. |

## Simple test plan

1. **Primary metric:** `booking_complete` per unique visitor (thank-you page). Secondary: `form_start` rate and hero `cta_click` rate.
2. **Split:** 50/50 A vs B first (the biggest difference in angle). Run C against the winner afterwards.
3. **How:** swap the H1 text with a GTM custom HTML tag or an experiment tool, keyed on a first-party cookie so a visitor always sees the same variant. Push `{ event: 'experiment_view', experiment: 'hero_h1', variant: 'A' }` when the variant renders.
4. **Sample size:** with low traffic, do not call a winner before roughly 100 form starts per variant and at least two full weeks (to cover weekday and weekend behaviour). Treat anything smaller as directional only.
5. **Guardrail:** keep message match. If LinkedIn posts or outreach messages use a specific promise, send that traffic to the variant that repeats it, and exclude it from the test.

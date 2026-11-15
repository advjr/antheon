# Tour operator CRM dashboard funnel: notes

Branch: `funnel/tour-operator-crm` (committed locally, **not pushed**).

| File | What it is |
|---|---|
| `tour-operator-crm-dashboard.htm` | The funnel page (single goal: a Systems Audit request) |
| `tour-operator-crm-dashboard-thank-you.htm` | Thank-you page, fires `booking_complete`, `noindex` |
| `funnel/funnel.css`, `funnel/funnel.js` | Funnel-only styles and behaviour. Everything else comes from `blog/blog.css` and `blog/blog.js` |
| `funnel/sync_faq_schema.py` | Rebuilds the FAQPage JSON-LD from the visible FAQ. Run after any FAQ edit |
| `blog/media/travelz-crm-walkthrough-poster.jpg` | Still frame from the existing walkthrough video, used as the click-to-play poster |
| `sitemap.xml`, `llms.txt` | New (neither existed before) |
| `funnel-review/blog-funnel-links.diff` | Proposed blog changes, **not applied** |
| `ab-variants.md` | Hero headline variants and test plan |

---

## 1. Confirm before publishing

Every placeholder is a yellow `<mark class="ph">` on the page, so it is easy to spot. After replacing them, delete the marks and run `python funnel/sync_faq_schema.py` so the FAQ schema matches.

**Offer and process**
- [ ] Audit fee (hero microcopy logic, "What is a Systems Audit?", FAQ 1, final band)
- [ ] Audit call length and format (definition block, thank-you page)
- [ ] Whether the audit includes a mock-up of the buyer's own one-screen view (hero microcopy)
- [ ] Reply time after a request, for example "one business day" (final band, thank-you page)
- [ ] Rough duration of each step: Audit, Design, Build (steps 01 to 03)
- [ ] Typical audit and build timeline (FAQ 2)

**Facts about Antheon**
- [ ] Location wording and markets served (Quick Answer, FAQ 10). The site only implies the Philippines (+63 WhatsApp, `en_PH`)
- [ ] Meeting hours or time zones for Australian clients (FAQ 10)
- [ ] Hosting arrangement for dashboard builds (FAQ 4)
- [ ] Booking and payment platforms Antheon can connect (FAQ 3)
- [ ] Founder note: real name and photo, or keep it signed "Antheon". You removed your name from the blog byline on 11 Nov, so the default is the Antheon logo

**Proof**
- [ ] Platforms connected in the Australian build, if they can be named (Real example)
- [ ] **PROOF NEEDED:** one real result (hours saved per week, enquiry response time, overdue payments caught) with the client's written permission. Until then the section describes what was built and makes no result claims

**Privacy and data**
- [ ] Whether funnel contacts in MailerLite also receive newsletters (form privacy line). If they do, say so plainly, and add an unticked opt-in if consent is required in your markets
- [ ] **Create `privacy.htm`.** It does not exist yet and both pages link to it. Do not publish with a broken privacy link
- [ ] Create MailerLite custom fields `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer` and `landing_page`, or MailerLite will silently drop them
- [ ] The form reuses the homepage's field mapping: interest goes into `fields[last_name]` and the tools answer into `fields[country]`. Consider renaming those MailerLite fields so the data is readable

**Tracking**
- [ ] Replace `GTM-XXXXXXX` (both pages, head and noscript)

## 2. Decisions I made (please check)

- **Booking is a request, not a calendar booking.** The site has no calendar tool, so I reused the existing MailerLite form as asked. The CTA says "Book My Systems Audit" and the thank-you page says the request is in and that you reply with times. If you add Calendly, Cal.com or Google appointment slots later, put the link on the thank-you page. It is the single biggest upgrade available (see section 8).
- **Not "Free".** The homepage lists the Systems Audit as "Fixed / scoped", so the CTA is "Book My Systems Audit", not "Book My Free Systems Audit".
- **Process steps follow the site, not the blog.** The homepage publishes Audit, Design, Build, Optimise. The blog uses Discovery, Connect, Build, Grow. The funnel uses the homepage version. Consider aligning the blog later; it is outside the minimal blog edit.
- **The video loads only on click.** The hero shows the same cover image and the same "CRM walkthrough · Open the live demo" pill linking to the demo in a new tab, as on the blog. The blog's auto-fade to video after 3 seconds is not used here, because the brief asks for a click-to-play facade so nothing heavy loads before the visitor asks. The video plays muted, with controls, in the "What does it look like in practice?" section.
- **Canonical uses `www`.** `antheonph.com` 308-redirects to `www.antheonph.com`, but the existing pages' canonical tags use the bare domain. The funnel, sitemap and llms.txt use `www`. Recommend updating the other pages' canonicals to `www` too, so canonicals do not point at a redirect.
- **No `sameAs`.** The homepage schema lists generic `linkedin.com`, `instagram.com` and `facebook.com` URLs, which are not real profiles. They are left out here. Add your real profile URLs to both pages.
- **No consent banner on the site.** GTM is loaded the same way as on the rest of the site. If you run ads to EU or UK visitors, configure Consent Mode (default denied) in GTM before adding the Meta Pixel. Australia's Privacy Act does not require an opt-in banner for analytics, but the privacy policy should mention cookies and analytics.

## 3. Crawlers, sitemap and llms.txt

- **robots.txt does not exist.** All crawlers, including GPTBot, ClaudeBot, PerplexityBot and Google-Extended, are currently allowed by default. Recommended (not added, needs your approval):
  ```
  User-agent: *
  Allow: /
  Disallow: /client/
  Disallow: /e-profile/
  Sitemap: https://www.antheonph.com/sitemap.xml
  ```
  Adjust the `Disallow` lines to whichever folders should stay private. A robots.txt is not access control, so anything truly private needs a password, not just a Disallow.
- **sitemap.xml** is new. It lists the homepage, the funnel, the blog and the article. Submit it in Google Search Console after publishing.
- **llms.txt** is new, with a short site summary for AI assistants.

## 4. Keyword and question map

Search volumes are **unknown**: no keyword data source was used. Validate in Google Search Console or a keyword tool before investing in more pages.

**Primary keyword:** `tour operator CRM dashboard`
**Slug:** `/tour-operator-crm-dashboard.htm`. It matches the site's `.htm` convention, has lowercase hyphenated words and contains the exact primary keyword. It sits at the root so it reads as a service page rather than a blog post.

| Placement | Where it appears |
|---|---|
| Title | Tour Operator CRM Dashboard: One Live Screen \| Antheon |
| Meta description | "A custom tour operator CRM dashboard that puts bookings…" |
| First paragraph | Quick Answer block |
| H2 | "What is a tour operator CRM dashboard?" |
| URL | /tour-operator-crm-dashboard.htm |

**Secondary keywords:** custom CRM for tour operators; tour company dashboard; booking management dashboard for tour operators; track tour bookings and payments in one place; WhatsApp and Instagram enquiries CRM.

| Intent | Query | Answered by |
|---|---|---|
| Solution | custom CRM for tour operators | Quick Answer, Service schema |
| Solution | tour company dashboard | H2 "What is a tour operator CRM dashboard?" and the tab table |
| Solution | WhatsApp and Instagram enquiries CRM for tour company | Tab table (Inbox, Pipeline), automations table (Enquiry capture) |
| Problem | how to track tour bookings and payments in one place | Problem H2, Overview tab row |
| Problem | how to stop losing tour enquiries | Pain list, Quote gone quiet and Enquiry capture rows |
| Problem | how to see departures and balances at a glance | Departures row, Payment overdue row, departure checklist definition |
| Definition | what is a CRM dashboard | H3 definition block |
| Definition | what is a Systems Audit | H3 definition block, H2 "How does the Systems Audit work?" |
| Comparison | CRM vs booking software | FAQ 3 "Do I have to replace my booking system?" |
| Comparison | custom CRM vs off-the-shelf for travel companies | "This is not for you if" block, FAQ 3 |
| Cost | what does it cost to run an AI assistant on my data | H3 in the AI section, FAQ 1 |
| Brand and location | Antheon, Philippines-based | Quick Answer, FAQ 10 (confirm wording) |

The blog targets the informational "how I built it" intent, and the funnel targets the commercial intent. The copy was rewritten rather than copied, so the two pages do not compete.

## 5. Headline variants

See `ab-variants.md`. Variant A is live, and B and C are kept in an HTML comment at the top of the page.

## 6. Analytics event map

Every event is a `dataLayer.push`. GTM maps them to GA4 and Meta. The existing site pushes `cta_click` with `cta_id`, while the funnel uses `cta_location` and `cta_label`. Add both as variables in GTM.

| Event | Fires when | Parameters | GA4 | Meta (via GTM) |
|---|---|---|---|---|
| `cta_click` | Any "Book" button or link, once per click | `cta_location` (header, hero, mid-what, video, mid-ai, mid-example, mid-how, sticky), `cta_label` | Event | None |
| `demo_open` | Live demo link clicked | `demo_location` (hero, hero-cover, demo-section, thank-you) | Event | ViewContent (optional) |
| `video_play` | Walkthrough played, once per page view | `video_title` | Event | None |
| `scroll_depth` | 25, 50, 75 and 90 percent, once each | `percent` | Event | None |
| `faq_open` | FAQ question opened | `question` | Event | None |
| `form_start` | First input in the audit form, once | `form_id` = tour_crm_audit | Event | None |
| `form_submit` | Valid form submitted | `form_id`, `cta_location`, `utm_source`, `utm_medium`, `utm_campaign` | Event | Lead (optional) |
| `booking_complete` | Thank-you page, only after a real submit, once (a refresh does not re-fire it) | `form_id`, `conversion` = primary, `utm_*` | **Key event (primary conversion)** | **Schedule or Lead (primary)** |

**Attribution:** the first-touch `utm_*`, the referrer and the landing page are saved for the visit and sent with the form as hidden fields. Section 1 has the custom fields to create in MailerLite.

**GTM setup checklist:** replace the container ID, add the GA4 config tag, add a custom event trigger per event name, mark `booking_complete` as a key event, add the Meta Pixel through GTM only if you run Meta ads, test in Preview, then publish.

## 7. Image plan

| File | Size | Where | Status |
|---|---|---|---|
| `blog/images/ceo-one-screen-crm-dashboard.jpg` (+ `-sm.jpg` 640x360) | 1536x864 | Hero cover, preloaded as the LCP image | Existing, reused unchanged |
| `blog/media/travelz-crm-walkthrough-poster.jpg` | 1600x900 | Click-to-play poster in "What does it look like in practice?", lazy-loaded | New, a still frame from the existing video (real product, not generated) |
| `blog/media/travelz-crm-walkthrough.mp4` | 1600x900, 59 s, 3.7 MB | Loads only after the visitor presses play | Existing |
| `asset/Ann.png` | 40x34 (header), 56x56 (founder note) | Logo | Existing |
| `asset/og-tour-operator-crm-dashboard.jpg` | **1200x1200** | Open Graph and WhatsApp previews | **To create.** The page uses the 1536x864 cover until then |
| Founder photo (optional) | 112x112 (2x of 56) | Founder note | **To provide** if you choose to show it |

**OG image (1200x1200).** Build it in Figma or Canva from real assets rather than generating a fake interface:
- **Layout:** top 45 percent dark ink `#1A1230` with a soft violet `#9333EA` to blue `#3B82F6` glow in the corners (same as the site's CTA band). Headline in Instrument Serif, white, 84 to 96 px: "See your whole tour business on one screen". The Antheon AN logo sits top left.
- **Lower half:** a real screenshot of the Travelz Overview tab (from the demo), with rounded corners and a soft shadow, slightly tilted at most.
- **Readability:** text must be readable at 300 px wide (WhatsApp thumbnail).

If you want an AI-generated background only, use this prompt: *"Abstract dark background for a software product banner, deep navy-violet #1A1230 base, soft out-of-focus violet #9333EA glow top left and blue #3B82F6 glow bottom right, subtle grain, calm and premium, no objects, no text, no people, 1:1 aspect ratio."* Negative prompt: *"text, letters, logos, UI, people, faces, busy patterns, neon, lens flare, stock photo look"*.

**Founder photo (optional) prompt:** not recommended to generate. Use a real photo, because an AI headshot on a "real engineer" note would break the page's honesty rule.

## 8. QA results (self-review)

| Check | Result |
|---|---|
| Same cover image, pill and demo link as the blog | Pass (same files, same `cover-demo` markup, opens in a new tab) |
| Looks like the same site | Pass (loads `blog/blog.css`, same fonts, buttons, takeaways card, tables, CTA band, footer) |
| One H1, question H2s | Pass: 1 H1, 6 of 10 H2s are questions (60 percent) |
| Quick Answer in the first 200 words, real HTML | Pass |
| Definition blocks (CRM dashboard, command centre, pipeline, departure checklist, Systems Audit) | Pass |
| Tab table and alert table as real HTML tables | Pass |
| Walkthrough summary visible on the page | Pass |
| JSON-LD single `@graph`, valid; FAQPage matches the visible FAQ | Pass (generated from the page by `sync_faq_schema.py`) |
| Canonical, `lang`, OG, Twitter, alt text on every image | Pass |
| No em or en dashes in text, meta or schema | Pass (0 in both pages and all new files) |
| Font minimums | Pass: body paragraphs are 18 px or more on desktop and 16 px or more on mobile. Helper text (microcopy, captions, privacy line, step card notes) is 14 to 16 px, and table cells are 16 px to match the blog's own tables. Nothing is under 14 px on desktop or 13 px on mobile |
| `text-wrap: balance` on headlines, no orphaned words at 375 and 1440 px | Pass (checked automatically, 0 orphans) |
| No horizontal overflow at 375 and 1440 px | Pass |
| 5-second test (headline, subhead and CTA visible without scrolling) | Pass at 1440x900 and 375x812 |
| Motion: opacity and transform only, under 1 s, reduced motion respected | Pass (blog's reveal rules) |
| No video or third-party player before click | Pass |
| Images: explicit width and height, below-the-fold lazy-loaded, no base64 photos | Pass |
| Sticky mobile CTA: `bottom: 0`, flat padding, `::after` bleed, no safe-area insets, body padding 52 px | Pass; shown after the hero, hidden while the form is on screen |
| FAQ: keyboard-operable buttons, `aria-expanded` and `aria-controls`, answers in the DOM | Pass |
| Touch targets at least 44 px | Pass for buttons, links, FAQ rows and form fields |
| Genuineness: no countdowns, fake scarcity, testimonials, logos, stars or invented stats | Pass |
| Events fire once each; `booking_complete` only on the thank-you page after a real submit | Pass (tested, including refresh) |
| Form: name, work email, business name, optional tools; no phone; nothing pre-ticked | Pass |
| Privacy policy link | **Fail until `privacy.htm` exists** |
| Core Web Vitals | Not measured on a live server. Locally the LCP image is preloaded, there is no layout shift from images, and scripts are deferred. Run PageSpeed Insights after deploying a preview |

**Final improvement made:** after any "Book" jump on desktop, the cursor now lands in the first form field, saving the visitor a click at the moment of intent. Phones are skipped so the keyboard does not pop up uninvited.

**Biggest remaining lever (needs you):** a real calendar booking link (Calendly, Cal.com or Google appointment schedule) on the thank-you page, so the request becomes a booked time slot immediately instead of waiting for an email reply.

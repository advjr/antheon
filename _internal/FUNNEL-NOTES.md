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
| `_internal/funnel-review/blog-funnel-links.diff` (now applied) | Proposed blog changes, **not applied** |
| `_internal/ab-variants.md` | Hero headline variants and test plan |

---

## 1. Status of placeholders (updated 16 Nov 2026)

All yellow placeholders are resolved on both funnel pages.

| Item | Resolution |
|---|---|
| Audit fee | Free. The CTA is now "Book My Free Systems Audit", and the homepage pricing card, FAQ and schema say free too |
| Call length | 30 minutes |
| Reply time | Between 8 AM and 10 PM Philippine Time (GMT+8), on the funnel, thank-you page, homepage contact section and privacy page |
| Location | Removed. The pages say Antheon works fully remotely |
| Founder note | Section removed (no name or photo) |
| Step timings | Audit: "Free, one 30-minute call". Design and Build: "Timeline set in your build scope". Optimise: "Ongoing, optional" |
| Platforms, hosting, newsletter wording | Rephrased so nothing unconfirmed is claimed |
| Real result | **Held.** An HTML comment in the Real example section marks where one client-approved result goes |

**Still open**
- [x] GTM container GTM-MZ2C3CM3 installed on every page (homepage, funnel, thank-you, privacy, blog, clinic, partners). GA4: G-60WG0ZVRX5, configured inside GTM.
- [ ] Create MailerLite custom fields `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer` and `landing_page`
- [ ] Privacy policy defaults I chose: enquiries kept for up to 24 months, privacy requests answered within 30 days. Change them if you prefer, and have the policy reviewed by a lawyer if you take on regulated clients
- [ ] Create the 1200x1200 OG image (section 7)
- [ ] Homepage trust strip shows Meridian Travel, Stonecroft Builders and Pulse Health Partners logos. If any of these are not real clients, remove them: invented client logos break the site's honesty and hurt trust signals for search and AI
- [ ] Add real `sameAs` profile URLs (LinkedIn, Instagram, Facebook) to the homepage Organization schema when the profiles exist. The generic placeholders were removed

## 2. Decisions I made (please check)

- **Booking is a request, not a calendar booking.** The site has no calendar tool, so I reused the existing MailerLite form as asked. The CTA says "Book My Systems Audit" and the thank-you page says the request is in and that you reply with times. If you add Calendly, Cal.com or Google appointment slots later, put the link on the thank-you page. It is the single biggest upgrade available (see section 8).
- **Free audit everywhere.** The audit is free and 30 minutes, so the homepage pricing card ("Free / 30-minute call"), the homepage FAQ (new "Is the Systems Audit free?" question) and the schema now match the funnel.
- **One process name everywhere.** The blog's steps were renamed from Discovery, Connect, Build, Grow to Audit, Design, Build, Optimise, matching the homepage and the funnel.
- **The video loads only on click.** The hero shows the same cover image and the same "CRM walkthrough · Open the live demo" pill linking to the demo in a new tab, as on the blog. The blog's auto-fade to video after 3 seconds is not used here, because the brief asks for a click-to-play facade so nothing heavy loads before the visitor asks. The video plays muted, with controls, in the "What does it look like in practice?" section.
- **Canonical uses `www` site-wide.** `antheonph.com` 308-redirects to `www.antheonph.com`, so every canonical, `og:url` and schema URL on the homepage, blog, projects and new pages now uses `www`.
- **No `sameAs`.** The homepage schema listed generic `linkedin.com`, `instagram.com` and `facebook.com` URLs, which are not real profiles, so they were removed.
- **No consent banner on the site.** GTM is loaded the same way as on the rest of the site. If you run ads to EU or UK visitors, configure Consent Mode (default denied) in GTM before adding the Meta Pixel. Australia's Privacy Act does not require an opt-in banner for analytics, but the privacy policy should mention cookies and analytics.

## 3. Crawlers, sitemap, llms.txt and privacy

- **robots.txt (new):** allows all crawlers, names the AI crawlers explicitly (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Applebot-Extended), excludes internal and client folders and the thank-you page, and points to the sitemap. Excluding a folder in robots.txt does not protect it: `/client/`, `/proposal.html` and `/private-office-licence-agreement.html` are still reachable by anyone with the link.
- **sitemap.xml (new):** home, funnel, projects, blog, the article and the privacy page. The Travelz demo is `noindex` (sample data), so it is not listed. Submit the sitemap in Google Search Console after publishing.
- **llms.txt (new):** a site summary with key facts (free 30-minute audit, process, engagements, ownership, reply hours) and links.
- **privacy.htm (new):** a plain-language policy matching what the site really uses (MailerLite forms, Google Tag Manager and Analytics, Vercel hosting, Google Fonts, WhatsApp, browser storage in the demo). Linked from the footers of the homepage, blog pages, funnel, thank-you page and the forms.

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

See `_internal/ab-variants.md`. Variant A is live, and B and C are kept in an HTML comment at the top of the page.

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
| `asset/Ann.png` | 40x34 (header) | Logo | Existing |
| `asset/og-tour-operator-crm-dashboard.jpg` | **1200x1200** | Open Graph and WhatsApp previews | **To create.** The page uses the 1536x864 cover until then |

**OG image (1200x1200).** Build it in Figma or Canva from real assets rather than generating a fake interface:
- **Layout:** top 45 percent dark ink `#1A1230` with a soft violet `#9333EA` to blue `#3B82F6` glow in the corners (same as the site's CTA band). Headline in Instrument Serif, white, 84 to 96 px: "See your whole tour business on one screen". The Antheon AN logo sits top left.
- **Lower half:** a real screenshot of the Travelz Overview tab (from the demo), with rounded corners and a soft shadow, slightly tilted at most.
- **Readability:** text must be readable at 300 px wide (WhatsApp thumbnail).

If you want an AI-generated background only, use this prompt: *"Abstract dark background for a software product banner, deep navy-violet #1A1230 base, soft out-of-focus violet #9333EA glow top left and blue #3B82F6 glow bottom right, subtle grain, calm and premium, no objects, no text, no people, 1:1 aspect ratio."* Negative prompt: *"text, letters, logos, UI, people, faces, busy patterns, neon, lens flare, stock photo look"*.


## 8. QA results (self-review)

| Check | Result |
|---|---|
| Same cover image, pill and demo link as the blog | Pass (same files, same `cover-demo` markup, opens in a new tab) |
| Looks like the same site | Pass (loads `blog/blog.css`, same fonts, buttons, takeaways card, tables, CTA band, footer) |
| One H1, question H2s | Pass: 1 H1, 5 of 9 H2s are questions (56 percent; the founder section was removed) |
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
| Privacy policy link | Pass (`privacy.htm` created and linked site-wide) |
| Core Web Vitals | Not measured on a live server. Locally the LCP image is preloaded, there is no layout shift from images, and scripts are deferred. Run PageSpeed Insights after deploying a preview |

**Final improvement made:** after any "Book" jump on desktop, the cursor now lands in the first form field, saving the visitor a click at the moment of intent. Phones are skipped so the keyboard does not pop up uninvited.

**Biggest remaining lever (needs you):** a real calendar booking link (Calendly, Cal.com or Google appointment schedule) on the thank-you page, so the request becomes a booked time slot immediately instead of waiting for an email reply.

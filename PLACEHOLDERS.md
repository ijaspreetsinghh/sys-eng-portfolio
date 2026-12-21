# Placeholders to fill in

Nothing on the live site is invented. Anything below that is empty is **hidden in production**.
In `npm run dev` it shows as a dashed "TODO" box so you can see exactly where it goes.

## 1. Headline claims (must match LinkedIn and your CV)
File: `lib/site-stats.ts`
- [ ] `yearsExperience` is **5** ("5+ years"). Your timeline in `lib/data.ts` shows freelance work from May 2021. If you count the 2017-18 internship or other work, change the number and make LinkedIn show the same dates.
- [ ] `projectsDelivered` is **27**. `lib/data.ts` lists 15 case studies. Keep 27 only if you can name them on request.
- [ ] Countries served: `COUNTRIES_SERVED` in `lib/data.ts` (UK, USA, India, Canada).

## 2. Results for each case study (2 or 3 numbers each)
File: `lib/proof.ts` → `projectMetrics`. Use value + unit + timeframe/sample in the label,
e.g. `{ value: "3 h → 0", label: "daily manual scheduling, 2 sites, since launch" }`.
- [ ] bookdrive (pass rate, session frequency, users, over what period)
- [ ] multi-tenant-erp (stockouts, hours saved, orders per week, sites)
- [ ] urban-route-nemt (missed pickups, trips per day, fleet size)
- [ ] petspos
- [ ] gateflow
- [ ] site-assistant (see section 5)
- [ ] The outcome sentences in `lib/data.ts` still contain vague wording ("went up", "dropped"). Replace them with the real numbers once you have them.

## 3. Screenshots and demo video
File: `lib/proof.ts` → `projectMedia`. Put images in `/public/work/`, then list them with alt text. Video must be a YouTube (`youtube-nocookie.com/embed/...`), Loom (`loom.com/embed/...`) or Vimeo (`player.vimeo.com/video/...`) embed URL.
- [ ] One screenshot set per case study
- [ ] Optional 60-90 second demo video for the best 2 projects

## 4. Third-party validation
File: `lib/proof.ts`
- [ ] `testimonials`: replace the two `todo: true` entries with real quotes (with permission). Delete the `todo` flag. Add `linkedin` if it is a LinkedIn recommendation.
- [ ] `clientLogos`: add logo files to `/public/logos/` and list them (only with permission). Empty = row hidden.

## 5. Technical deep dive (the site assistant)
File: `lib/deepdives.ts` → `"site-assistant"`
- [ ] `evaluation`: run a test set (suggest 40-100 real questions: answerable, out-of-scope, prompt-injection). Fill method, test-set size, accuracy %.
- [ ] `performance`: measure p50 / p95 latency, cost per query, average tokens per query from real logs.
- [ ] Review the "What I would do differently" bullets. They are factual limitations found in the code, rewrite in your own words.
- [ ] Optional: make another project a deep dive (BookDrive is the natural one). Add an entry keyed by its project id.

## 6. Unpublished article drafts
File: `lib/insights.ts` (entries with `draft: true`)
- [ ] "How I cut LLM cost by {{X}}% on {{project}}": fill every `{{...}}`, then delete `draft: true`
- [ ] "How I evaluate an AI assistant before shipping": fill every `{{...}}`, then delete `draft: true`
Drafts never appear in the sitemap, RSS feed, search or the AI assistant until published.

## 7. GitHub featured repositories
File: `lib/github.ts`
- [ ] Optional: add `GITHUB_TOKEN` (a fine-grained token with no extra permissions) to Vercel to show your **pinned** repos. Without it the section lists your most-starred public non-fork repos. If neither returns anything, the section is hidden.
- [ ] Pin your best 4-6 repos on GitHub and give each a one-line description.

## 8. Things to double check
- [ ] Project name "Flexography": I corrected the display name from "Flexograpphy". The live URL (`flexograpphy.qooperlabs.com`) is unchanged. If "Flexograpphy" is the real brand, revert the name in `lib/data.ts`.
- [ ] Which products show as "In development": `lib/projectStatus.ts` (currently LoopPack and ProofCheck).
- [ ] The booking link is `https://cal.com/jsx8ra1/discovery`, set in `components/CalButton.tsx`.

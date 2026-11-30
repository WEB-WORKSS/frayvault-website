# Frayvault website

Public website and in-browser product demo for Frayvault ("Every freight invoice, verified.").
Static HTML, no dependencies, Node 20+ only to build.

**Positioning:** Frayvault is a freight audit platform for mid-sized shippers, freight forwarders and 3PLs. It checks every carrier invoice line against contracted rates and shipping documents, so finance teams catch overcharges, duplicate bills and unauthorized fees before they pay.

## Run locally

```powershell
npm start
```

This builds the site into `dist/` and serves it at http://localhost:4173. The local server also accepts the contact form and appends leads to `.data/leads.jsonl`.

## Where things live

| File | What it holds |
|---|---|
| `site.config.json` | **The only file to edit per launch:** domain, email, founders, legal entity, address, LinkedIn |
| `src/content.mjs` | All shared copy: stage, features and their status, AWS services, statistics, pricing, FAQ |
| `src/pages.mjs` | Page templates for `/`, `/product`, `/how-it-works`, `/solutions`, `/technology`, `/security`, `/pricing`, `/about`, `/contact`, `/privacy`, `/terms` and the 404 page |
| `src/demo-data.mjs` | Fictional sample data shared by the demo and the marketing visuals |
| `src/demo-pages.mjs`, `assets/demo.js` | The `/demo` app (invoices, invoice detail, rate rules, disputes, savings) |
| `assets/site.css` | Design system |
| `aws/contact-form/` | Lambda + SES handler for `POST /api/contact` |
| `aws/cloudfront-rewrite.js` | Clean-URL rewrite for S3 + CloudFront hosting |

Facts are rendered from one source, so the company name, stage, features, AWS status and pricing stay identical on every page, in the meta tags and in the JSON-LD.

## Deploy

### Vercel (current)

`vercel.json` sets the build command (`npm run build`) and the output directory (`dist`). The contact form posts to `api/contact.js`, a Vercel function.

- Each lead is written to the function's runtime logs.
- Set the `LEAD_WEBHOOK_URL` environment variable (Slack, Zapier, Make, etc.) to also receive each lead as JSON.

### AWS (alternative)

1. Fill in `site.config.json`, then run `npm run build`.
2. Upload `dist/` to any static host. On AWS: put it in an S3 bucket behind CloudFront with Origin Access Control. Attach `aws/cloudfront-rewrite.js` as a viewer-request CloudFront Function, and add a custom error response that maps 403 and 404 to `/404.html` with status 404.
3. **Contact form backend.** Deploy `aws/contact-form/` as a Node 20 Lambda behind an API Gateway HTTP API route `POST /api/contact`. Route `/api/*` from the CloudFront distribution to that API. Set these environment variables:
   - `CONTACT_TO`: the inbox that receives leads
   - `CONTACT_FROM`: an SES-verified sender on your domain
   - `ALLOWED_ORIGIN`: `https://www.<domain>`

   If the API is on a different origin, set `formEndpoint` in `site.config.json` to its full URL.

## Truthfulness rules this build follows

- **Stage:** pre-launch, matching the AWS Activate description ("planning stage; no customers or launched features"). Every feature is labeled "Planned · first release" or "Planned · later release".
- **AWS:** all six services are shown as **proposed, not yet deployed**. The site never says "Built on AWS" or "Powered by Amazon Bedrock". It states that Frayvault is not an AWS partner. KMS, IAM and CloudWatch are listed only as "Under evaluation".
- **Pricing:** labeled "Proposed" and "Not yet available for purchase". Pilot terms are by agreement.
- **Demo:** every screen carries "Demo · Sample data". All IDs and carriers are fictional (`DEMO-INV-…`, "Northfield Freight Lines", `.example` email domains). Assistant answers are scripted from the sample calculation and labeled "not live AI output". Nothing is sent anywhere.
- **No** testimonials, logos, user counts, savings claims, certifications or team members that were not provided.
- **Industry figures** (each links to its source and is marked as describing the market, not Frayvault results):
  - CSCMP *State of Logistics Report 2026*: U.S. business logistics costs of $2.4 trillion, 7.8% of GDP. Read on cscmp.org on 30 Nov 2026.
  - ATRI *Operational Costs of Trucking* (July 2026): $2.336 per mile in 2025, up 3.4%. Verified via Transport Topics' report of the study; ATRI's own page could not be loaded.

## Open items before publishing (need real facts or decisions)

1. **Domain** (`domain`). Without it, canonical URLs, `og:url`, `sitemap.xml` and the JSON-LD URL are omitted.
2. **Business email on that domain** (`email`). The build warns if the email domain doesn't match the website domain.
3. **Founders** (`founders`): name, title, LinkedIn URL and photo. Put photos in `assets/team/`. Until this is filled in, the Team section and the "Team" nav link are hidden, which weakens the Activate review.
4. **Legal entity name, registration country and address** (optional). The legal pages adapt automatically.
5. **LinkedIn company page.** `linkedin.com/company/frayvault` is unverified, so it is kept off the site. Add it to `linkedinCompanyUrl` once the page exists.
6. **Legal review** of `/privacy` and `/terms`, including governing law and jurisdiction once the entity is known.
7. **Company size** (default 2–10) is not shown anywhere. Add it only once verified.
8. **Social share image:** add a 1200×630 PNG and an `og:image` tag in `src/layout.mjs`.
9. **Brand font (optional):** the site uses system fonts, so no third-party requests are made, which keeps the privacy policy accurate. To use a brand font, self-host it.
10. **As things ship:** update `STATUS`/`FEATURES`, `STAGE` and `AWS` in `src/content.mjs` (for example "deployed" or "available to pilot partners"), and update the "What is and isn't built yet" table on `/security`.

# AEO / GEO Launch Checklist

Use this before publishing a landing page, product page, guide, or comparison
page that should be understandable to search engines and AI answer systems.

## Crawlability

- [ ] Page returns HTTP 200.
- [ ] Canonical URL is present and points to the preferred URL.
- [ ] Page is not blocked by `robots.txt`.
- [ ] Page does not use `noindex`.
- [ ] Sitemap includes the page.
- [ ] Internal links point to the page from relevant sections.

## AI Search Files

- [ ] `/robots.txt` exists.
- [ ] `/sitemap.xml` exists.
- [ ] `/llms.txt` exists and lists important pages.
- [ ] `/llms-full.txt` exists for expanded site context.
- [ ] AI crawler rules match your content policy.

## Answer-Ready Content

- [ ] The H1 clearly states the product, category, or offer.
- [ ] The first screen explains who the page is for.
- [ ] The page answers high-intent questions directly.
- [ ] Important answers appear in short paragraphs or lists.
- [ ] FAQs cover objections and comparison questions.
- [ ] Claims are specific, sourced, or qualified.

## Structured Data

- [ ] Organization or LocalBusiness schema is present where relevant.
- [ ] WebSite schema is present on the homepage.
- [ ] Article schema is present on editorial pages.
- [ ] Product or SoftwareApplication schema is present on product pages.
- [ ] FAQPage schema matches visible FAQ content.
- [ ] JSON-LD is valid JSON and does not include placeholders.

## Trust Signals

- [ ] Contact or support path is visible.
- [ ] Pricing, limitations, and caveats are clear.
- [ ] Methodology or documentation explains how claims are produced.
- [ ] Author, company, or reviewer information is present where relevant.
- [ ] Last updated date is visible for technical or guide content.

## Conversion

- [ ] Primary CTA is visible above the fold.
- [ ] Secondary CTA supports evaluation, such as sample report or docs.
- [ ] The next action matches user intent.
- [ ] Analytics tracks CTA clicks and checkout starts.
- [ ] A sample or preview reduces uncertainty before purchase.

Run a deeper audit:

https://aeocheck.xyz/tools/aeo-checker

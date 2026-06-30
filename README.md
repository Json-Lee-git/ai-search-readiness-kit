# AI Search Readiness Kit

Open-source templates and checks for making pages easier for AI search
systems to crawl, understand, and cite.

![AI Search Readiness Kit CLI demo](assets/demo-terminal.svg)

[Run the free hosted audit](https://aeocheck.xyz/tools/aeo-checker)
or preview the [$19 Fix Pack](https://aeocheck.xyz/sample-aeo-report).

## Why This Exists

SEO tells you whether a page can compete in search results. AI search adds
another question: can ChatGPT, Claude, Gemini, Perplexity, and Google AI
Overviews understand the page well enough to answer from it or cite it?

This kit gives developers and SEO operators practical files, schema examples,
and a small URL checker for improving that foundation.

## What You Get

- `llms.txt` and `llms-full.txt` starter templates
- `robots.txt` examples for AI crawler access
- JSON-LD templates for Organization, WebSite, Article, FAQPage, Product,
  and HowTo pages
- A technical AEO/GEO launch checklist
- A zero-dependency Node.js URL checker
- Example page structure for answer-ready content

## Quick Start

Run a basic AI search readiness check for any public URL:

```bash
npx ai-search-readiness-kit https://example.com
```

Or clone this repository and run the checker directly:

```bash
git clone https://github.com/Json-Lee-git/ai-search-readiness-kit.git
cd ai-search-readiness-kit
node bin/check.js https://example.com
```

The checker looks for:

- HTTP status and canonical URL
- page title and meta description
- robots directives
- heading structure
- FAQ-like question headings
- JSON-LD structured data
- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- `llms-full.txt`

For a deeper audit with prioritized fixes, run the hosted checker:

[https://aeocheck.xyz/tools/aeo-checker](https://aeocheck.xyz/tools/aeo-checker)

## Use Cases

### Launching a New Landing Page

Use the checklist before publishing to confirm the page is crawlable,
answer-ready, and supported by machine-readable site files.

### Updating an SEO Page for AI Answers

Use the schema templates and page structure examples to make important facts,
entities, and direct answers easier to extract.

### Handing Fixes to a Developer

Use this kit for the baseline implementation, then unlock the hosted Fix Pack
when you need copy-ready schema, `llms.txt`, and prioritized repair steps.

## Repository Map

```text
bin/check.js                     CLI readiness checker
templates/llms.txt               LLMs.txt starter file
templates/llms-full.txt          Expanded site summary template
templates/robots.allow-ai.txt    Example robots.txt allowing AI crawlers
templates/robots.restrict-ai.txt Example robots.txt limiting AI crawlers
templates/schema/*.json          JSON-LD templates
checklists/aeo-geo-launch.md     Launch checklist
examples/answer-ready-page.md    Page structure example
```

## Hosted Audit

This repository is intentionally lightweight. It does not estimate rankings,
citations, or AI visibility. It checks implementation basics.

The hosted audit at AEOCHECK adds:

- scored technical readiness
- crawler and AI file checks
- structured data recommendations
- answer-ready content analysis
- paid Fix Pack with copy-ready implementation details

[Run the free audit](https://aeocheck.xyz/tools/aeo-checker)

## Contributing

Issues and pull requests are welcome for:

- additional schema templates
- crawler documentation updates
- framework-specific examples
- better checks in `bin/check.js`
- real-world implementation notes

Please keep the project practical. The goal is implementation clarity, not
ranking guarantees.

## License

MIT

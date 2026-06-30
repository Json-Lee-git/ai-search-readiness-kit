#!/usr/bin/env node

const target = process.argv[2];

if (!target) {
  console.error('Usage: ai-search-readiness-kit https://example.com');
  process.exit(1);
}

function normalizeUrl(input) {
  try {
    return new URL(input).toString();
  } catch {
    return new URL(`https://${input}`).toString();
  }
}

function originFor(url) {
  return new URL(url).origin;
}

function findFirst(html, regex) {
  const match = html.match(regex);
  return match?.[1]?.trim() ?? '';
}

function countMatches(html, regex) {
  return [...html.matchAll(regex)].length;
}

function hasQuestionHeadings(html) {
  return /<h[1-3][^>]*>\s*(who|what|when|where|why|how|can|does|is|are)\b[^<]*\?/i.test(
    html
  );
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      'user-agent':
        'ai-search-readiness-kit/0.1 (+https://aeocheck.xyz/tools/aeo-checker)',
    },
  });

  const text = await response.text();
  return { response, text };
}

async function checkOptionalFile(url) {
  try {
    const { response } = await fetchText(url);
    return response.ok;
  } catch {
    return false;
  }
}

function printCheck(label, ok, detail = '') {
  const marker = ok ? 'OK ' : 'WARN';
  console.log(`${marker} ${label}${detail ? ` - ${detail}` : ''}`);
}

async function main() {
  const url = normalizeUrl(target);
  const origin = originFor(url);

  console.log(`AI Search Readiness Check`);
  console.log(`URL: ${url}`);
  console.log('');

  const { response, text: html } = await fetchText(url);

  const title = findFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = findFirst(
    html,
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i
  );
  const canonical = findFirst(
    html,
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i
  );
  const robots = findFirst(
    html,
    /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["'][^>]*>/i
  );
  const h1Count = countMatches(html, /<h1\b/gi);
  const h2Count = countMatches(html, /<h2\b/gi);
  const jsonLdCount = countMatches(
    html,
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>/gi
  );
  const hasFaqText = /faq|frequently asked questions/i.test(html);

  printCheck('HTTP response', response.ok, `status ${response.status}`);
  printCheck('Title tag', title.length > 0, title || 'missing');
  printCheck(
    'Meta description',
    description.length > 0,
    description || 'missing'
  );
  printCheck('Canonical link', canonical.length > 0, canonical || 'missing');
  printCheck(
    'Robots meta',
    !/noindex|none/i.test(robots),
    robots || 'not detected'
  );
  printCheck('Single H1', h1Count === 1, `${h1Count} found`);
  printCheck('H2 structure', h2Count > 0, `${h2Count} found`);
  printCheck('Question headings', hasQuestionHeadings(html));
  printCheck('FAQ-like content', hasFaqText);
  printCheck('JSON-LD schema', jsonLdCount > 0, `${jsonLdCount} found`);

  const [robotsTxt, sitemap, llmsTxt, llmsFullTxt] = await Promise.all([
    checkOptionalFile(`${origin}/robots.txt`),
    checkOptionalFile(`${origin}/sitemap.xml`),
    checkOptionalFile(`${origin}/llms.txt`),
    checkOptionalFile(`${origin}/llms-full.txt`),
  ]);

  printCheck('robots.txt', robotsTxt);
  printCheck('sitemap.xml', sitemap);
  printCheck('llms.txt', llmsTxt);
  printCheck('llms-full.txt', llmsFullTxt);

  console.log('');
  console.log('For prioritized fixes, run:');
  console.log(`https://aeocheck.xyz/tools/aeo-checker?url=${encodeURIComponent(url)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});

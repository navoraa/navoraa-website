# Phase 2 — SEO and AEO implementation notes

## Included in this release

- Global Organization and WebSite JSON-LD with a stable Navoraa entity identifier.
- Founder Person JSON-LD on the About page.
- Service and BreadcrumbList JSON-LD on the core service pages and three new specialist pages.
- Updated, page-specific title and description metadata.
- Three specialist landing pages:
  - /enterprise-ai-readiness-assessment/
  - /azure-ai-platform/
  - /agentic-cloud-operations/
- Contextual internal links from the homepage and the Advise, Build and Evolve pages.
- Updated XML sitemap and llms.txt.
- Explicit OAI-SearchBot allowance in robots.txt.
- Removed robots.txt blocks for thank-you pages. These pages carry page-level noindex metadata, which needs to remain crawlable so search engines can see the noindex directive.
- Search content is written for enterprise decision-makers and technical evaluators; no keyword doorway pages or guaranteed rankings are promised.

## Before or immediately after merge

1. Verify https://navoraa.com.au/ in Google Search Console using the domain property and confirm its DNS ownership.
2. Submit https://navoraa.com.au/sitemap.xml in Google Search Console.
3. Verify the site in Bing Webmaster Tools and submit the same sitemap.
4. Review Bing Webmaster Tools' AI Performance report once data is available; it reports sampled citation activity across supported Copilot and Bing AI experiences, not rankings or a complete citation log.
5. Inspect the three new URLs and key existing URLs in Search Console after deployment. Request indexing where appropriate; do not repeatedly submit unchanged pages.
6. Validate structured data with Schema.org Validator and Google's Rich Results Test. Organization, Service, Person and BreadcrumbList markup describes entities and page relationships; not every type produces a Google rich result.
7. Run PageSpeed Insights on the homepage and all three specialist pages. Record field Core Web Vitals once real-user data accumulates.
8. Test titles, descriptions, canonicals, robots directives, sitemap entries and internal links on the deployed site.
9. Check Cloudflare security and bot controls so legitimate search crawlers are not challenged or blocked.
10. Decide separately whether GPTBot should be allowed for model-training crawling. This release explicitly allows OAI-SearchBot for ChatGPT Search; GPTBot has no separate robots directive and therefore remains governed by the general wildcard policy.
11. Confirm whether Navoraa is eligible for a Google Business Profile before creating or changing one. Do not publish a residential or virtual office address merely for local SEO.
12. Add a branded 1200 × 630 Open Graph image and verify how shared URLs render on LinkedIn and other platforms.

## Content and measurement operating model

- Publish useful, original material based on Navoraa's real architecture and delivery expertise, not mass-produced keyword variants.
- Keep author, company, service, location and capability claims consistent across the website and professional profiles.
- Cite authoritative sources when articles discuss standards, regulation, platform features or security guidance.
- Keep founder prior-engagement examples clearly distinct from projects delivered by Navoraa.
- Review Search Console queries, impressions, clicks, indexed URLs and page experience monthly.
- Review Bing AI Performance citation pages and grounding queries monthly where reporting is available.
- Treat AI citation counts as directional visibility signals, not a substitute for qualified enquiries or commercial outcomes.

## Guardrails

- Do not add LocalBusiness markup without verified business details and an eligible real-world customer-contact model.
- Do not add review/rating markup, client logos, customer references or outcome metrics unless genuine, attributable and authorised.
- Do not add FAQPage schema on the assumption that it creates FAQ rich results for a general B2B consulting site.
- Do not create keyword-only location pages for areas Navoraa does not genuinely serve.
- llms.txt is maintained as a plain-language site summary for systems that choose to use it; it is not a Google ranking signal or a substitute for crawlable HTML pages.
- Structured data helps describe entities and services but does not guarantee rankings, rich results, AI citations or inclusion in AI answers.

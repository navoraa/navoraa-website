# Navoraa Phase 1 refresh — launch checklist

This release is prepared on `feat/phase-1-enterprise-ai-refresh` and must be reviewed before it is merged into `main`. The live website is not changed by this branch.

## Required configuration and operational checks

1. **Cloudflare Web Analytics token**
   - In the Cloudflare dashboard, enable Web Analytics for `navoraa.com.au` and obtain the site's beacon token.
   - Add repository Actions variable `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` with that token.
   - The Next.js layout only injects the Cloudflare beacon when this variable is supplied. Without it, the site builds without analytics.
   - Confirm the beacon is visible and page views appear in Cloudflare after deployment.

2. **FormSubmit activation**
   - Confirm the FormSubmit endpoint for `lead@navoraa.com.au` is activated for both forms after the first submission/activation email.
   - Test native POST submissions (do not convert the forms to AJAX): FormSubmit documents that `_autoresponse` does not work with AJAX forms.
   - Test the contact autoresponse, including the one-business-day response commitment.
   - Test the framework autoresponse and confirm the PDF link arrives at the submitted work email.
   - Confirm each form generates its own notification to `lead@navoraa.com.au`.

3. **Framework PDF**
   - Confirm the PDF is present at `/downloads/navoraa-enterprise-ai-readiness-framework-overview.pdf`.
   - Test the email link on desktop and mobile. The website request confirmation does not display the PDF link; delivery is email-only.

4. **Privacy policy review**
   - Validate the current data-processing locations and overseas recipient countries for FormSubmit and other providers, and update the policy where specific countries can practicably be identified.
   - Confirm retention periods and the mailbox/storage process actually used for submissions.
   - Have the privacy policy reviewed against Navoraa's actual business circumstances and applicable Australian Privacy Act coverage. This website copy is an operational draft, not legal advice.

5. **Microsoft Partner branding**
   - Verify Navoraa's current Microsoft Partner status and permitted logo/brand usage in Partner Center immediately before merge.
   - If status or brand rights cannot be confirmed, remove or amend the partner designation before release.

6. **Claims and references**
   - Review founder credentials, experience statements and the founder profile link.
   - Check that prior professional engagements are clearly distinguished from Navoraa-delivered projects.
   - Do not add customer names, logos, outcome metrics or endorsements without written permission and supporting evidence.

7. **SEO and deployment**
   - Review the old indexed URL list, traffic and backlink profile; add redirects for changed URLs where needed before merging.
   - Check the sitemap, robots file, canonical URLs, page titles, descriptions, structured content and mobile layout.
   - Confirm the GitHub Pages workflow remains restricted to `main` pushes and manual workflow dispatch. Do not merge until review is complete.

## Release boundary

Phase 1 excludes industry landing pages, formal case-study pages, Insights, social media integrations, Microsoft Bookings, architecture diagram downloads and a CRM migration.

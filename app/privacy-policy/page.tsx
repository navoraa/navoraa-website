import type { Metadata } from "next";
import { SiteShell } from "../components/site";
export const metadata: Metadata = {
 title: "Privacy Policy",
 description: "How Navoraa collects, uses, stores and protects personal information submitted through this website.",
 alternates: { canonical: "https://navoraa.com.au/privacy-policy/" },
};
export default function PrivacyPolicyPage() {
 return <SiteShell><main>
  <section className="page-hero compact-hero"><div className="page-hero-content"><p className="eyebrow"><span/>Privacy and transparency</p><h1>Privacy Policy.</h1><p className="page-hero-lead">How Navoraa Pty Ltd handles information provided through this website and in business enquiries.</p><p className="policy-updated">Last updated: 21 December 2026</p></div></section>
  <article className="policy-content section-pad">
   <p>This policy explains how Navoraa Pty Ltd (Navoraa, we, us or our) collects, holds, uses and discloses personal information through navoraa.com.au and when people contact us about our services. It is intended to be clear and practical. It should be reviewed if our information handling practices or service providers change.</p>
   <h2>1. Information we collect</h2>
   <p>Depending on how you interact with us, we may collect your name, work email address, organisation, area of interest, message contents and information you choose to include in an enquiry. We may also receive information in follow-up correspondence or during a business engagement. Please do not submit sensitive or confidential information through the website form unless we have agreed an appropriate method for receiving it.</p>
   <h2>2. How we collect information</h2>
   <p>We collect information directly from you when you submit the contact form, request the Enterprise AI Readiness Framework overview, email us or otherwise contact Navoraa. The website uses FormSubmit to receive and route website form submissions to lead@navoraa.com.au. FormSubmit may send an automated acknowledgement to the email address you provide.</p>
   <h2>3. Why we use information</h2>
   <p>We use information to respond to enquiries, provide requested resources, understand the services you are interested in, communicate about the matter you raised, assess and scope potential engagements, maintain business records, protect the website and meet applicable legal obligations.</p>
   <p>A person who requests the framework overview may receive a relevant personal follow-up about the AI readiness needs raised by that request. This does not automatically subscribe the person to general marketing communications. Any ongoing marketing subscription will require a separate, optional choice.</p>
   <h2>4. Website analytics and cookies</h2>
   <p>Navoraa intends to use Cloudflare Web Analytics for aggregate website usage and performance insights. Cloudflare describes Web Analytics as privacy-focused and states that it does not collect visitors' personal data. Its Web Analytics beacon does not use cookies or local browser storage for its usage metrics. Analytics configuration may be adjusted or disabled as the website evolves.</p>
   <p>Phase 1 does not intentionally use advertising pixels, behavioural advertising trackers or optional marketing cookies. The site does not display a cookie consent banner for the selected cookie-free analytics configuration. Cloudflare's security, hosting and network services may separately process technical request information as part of delivering and protecting the website.</p>
   <h2>5. Service providers and disclosure</h2>
   <p>We use service providers to operate the website and deliver requested communications. These currently include GitHub Pages for website hosting, Cloudflare for DNS, security and planned Web Analytics, and FormSubmit for website form handling. We may disclose information to professional advisers, regulators or authorities where reasonably necessary or required by law.</p>
   <p>Third-party providers may process information using systems or infrastructure outside Australia. Navoraa does not represent that website form information is stored exclusively in Australia. The precise countries and locations used by a provider may change; please consult the provider's current privacy information. We will update this policy if we can practicably identify specific overseas recipient countries relevant to our arrangements.</p>
   <h2>6. Storage and security</h2>
   <p>Enquiry information routed to Navoraa is held in the business email and record-keeping systems used to manage enquiries and client relationships. We take reasonable practical steps to restrict access, protect systems and retain information only for as long as reasonably needed for the purposes described or as required by law. No method of internet transmission or electronic storage can be guaranteed to be completely secure.</p>
   <h2>7. Access and correction</h2>
   <p>You may ask us whether we hold personal information about you and request access or correction if it is inaccurate, out of date, incomplete or misleading. Contact us using the details below. We may need to verify your identity before responding and may be subject to lawful exceptions.</p>
   <h2>8. Privacy questions and complaints</h2>
   <p>If you have a privacy question or believe we have mishandled personal information, contact us at <a href="mailto:lead@navoraa.com.au">lead@navoraa.com.au</a> with the subject line “Privacy enquiry”. Please describe the concern and the outcome you are seeking. We will acknowledge and review the complaint, seek further information where needed and respond within a reasonable period.</p>
   <p>If you are not satisfied with our response, you may be able to raise a complaint with the Office of the Australian Information Commissioner (OAIC) at <a href="https://www.oaic.gov.au/" target="_blank" rel="noreferrer">oaic.gov.au</a>. Whether the Privacy Act 1988 (Cth) and Australian Privacy Principles apply to Navoraa depends on the circumstances and any applicable small-business or other exceptions. This policy describes Navoraa's intended handling practices and is not legal advice.</p>
   <h2>9. Links to other websites</h2>
   <p>This website may link to third-party websites. Their privacy practices are governed by their own policies, not this policy.</p>
   <h2>10. Changes to this policy</h2>
   <p>We may update this policy when our services, website features, providers or legal requirements change. The current version will be published on this page with the updated date.</p>
   <div className="policy-contact"><strong>Privacy contact</strong><a href="mailto:lead@navoraa.com.au">lead@navoraa.com.au</a><span>Navoraa Pty Ltd · Perth, Western Australia</span></div>
  </article>
 </main></SiteShell>;
}

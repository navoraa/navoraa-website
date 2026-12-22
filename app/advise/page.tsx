import type { Metadata } from "next";
import { BreadcrumbStructuredData, CTASection, FAQList, FrameworkDownload, PageHero, ServiceStructuredData, SiteShell } from "../components/site";
export const metadata: Metadata = {
  title: "Enterprise AI Readiness & Governance Advisory Perth",
  description: "Independent Perth advisory for enterprise AI readiness, AI governance, Azure and Microsoft 365 assessments, enterprise architecture and transformation roadmaps.",
  alternates: { canonical: "https://navoraa.com.au/advise/" },
};
const faqs = [
  { question: "What does an Enterprise AI Readiness Assessment deliver?", answer: "It provides an executive assessment report with an overall maturity view, individual dimension findings and recommendations, plus a detailed assessment pack, opportunity register and a sequenced 12–24-month roadmap with a first 90-day action plan." },
  { question: "How long does an assessment take?", answer: "The duration is agreed during scoping and depends on organisational size, complexity, risk, stakeholder availability and evidence access." },
  { question: "Can you assess Azure and Microsoft 365 environments?", answer: "Yes. Reviews can use the Microsoft Cloud Adoption Framework and Azure Well-Architected Framework, and assess Microsoft 365 identity, security, compliance, information governance, collaboration, operating practices and Copilot readiness." },
  { question: "Do you provide legal or certification services?", answer: "No. Navoraa provides technology, architecture and governance advisory. Legal advice and formal certification are outside the service scope." },
];
export default function AdvisePage() {
 return <SiteShell><main>
  <ServiceStructuredData name="Enterprise AI and Cloud Advisory" serviceType="Enterprise AI readiness, governance and architecture advisory" path="/advise/" description="Independent advisory for enterprise AI strategy, readiness, governance, Microsoft Cloud assessments and enterprise architecture." />
  <BreadcrumbStructuredData items={[{name:"Home",path:"/"},{name:"Advise",path:"/advise/"}]} />
  <PageHero eyebrow="Advise" title="Make confident decisions before committing to change." lead="Independent strategy, readiness, governance and architecture advice to help leaders understand where they are, where to go and what to do next." secondary="Download the AI Readiness Framework" secondaryHref="#framework-download"/>
  <section className="section-pad"><div className="content-intro"><p className="section-kicker">The challenge</p><h2>Complex decisions need an independent view.</h2><p>AI and cloud initiatives can become fragmented when strategic goals, risk appetite, data, architecture and delivery plans are considered separately. Navoraa connects these perspectives before investment and implementation decisions are locked in.</p></div><div className="challenge-grid"><article><h3>Unclear priorities</h3><p>Too many technology opportunities and no agreed way to compare business value, readiness and risk.</p></article><article><h3>Governance uncertainty</h3><p>Unclear decision rights, policies and assurance practices for AI, cloud and sensitive information.</p></article><article><h3>Architecture constraints</h3><p>Platform, data and integration decisions that limit security, scale, resilience or future choice.</p></article></div></section>
  <section className="section-pad capabilities-section"><div className="content-intro"><p className="section-kicker">Advisory capabilities</p><h2>Set direction. Reduce uncertainty. Create a practical plan.</h2></div><div className="capability-detail-grid">
   <article><span>AI STRATEGY</span><h3>Enterprise AI strategy and readiness</h3><p>Business alignment, AI maturity, opportunity discovery, value prioritisation, AI operating model and adoption roadmap.</p></article>
   <article><span>GOVERNANCE</span><h3>AI governance, risk and responsible AI</h3><p>Governance structures, policy, accountability, risk assessment, assurance and controls aligned to applicable frameworks.</p></article>
   <article><span>CLOUD</span><h3>Microsoft Cloud assessment</h3><p>Cloud Adoption Framework (CAF) and Azure Well-Architected Framework (WAF) assessments, maturity, governance and workload architecture review.</p></article>
   <article><span>MICROSOFT 365</span><h3>M365 and Copilot readiness</h3><p>Identity, security, information protection, permissions, compliance, collaboration and organisational adoption assessment.</p></article>
   <article><span>ARCHITECTURE</span><h3>Enterprise architecture and roadmaps</h3><p>Target-state architecture, platform strategy, technology options, investment sequencing and independent design assurance.</p></article>
   <article><span>SECURITY</span><h3>Security and resilience advisory</h3><p>Technology risk, cloud security posture, governance and security improvement priorities, using Australian guidance where relevant.</p></article>
  </div></section>
  <section className="section-pad seo-related-section">
   <div className="seo-related-copy"><p className="section-kicker">Flagship assessment</p><h2>Need a structured view of AI readiness?</h2><p>Explore the Navoraa Enterprise AI Readiness Assessment, including its seven dimensions, five maturity levels, evidence-led methodology and roadmap outputs.</p></div>
   <a className="seo-related-link" href="/enterprise-ai-readiness-assessment/">Explore the Enterprise AI Readiness Assessment <span>↗</span></a>
  </section>
  <section className="section-pad assessment-method">
   <div className="content-intro"><p className="section-kicker">Assessment methodology</p><h2>Discover. Assess. Prioritise. Roadmap.</h2><p>The Navoraa Enterprise AI Readiness Framework is a Navoraa-developed approach combining a practical maturity model with recognised references where relevant.</p></div>
   <div className="process-grid"><article><span>01</span><h3>Discover</h3><p>Clarify goals, operating context, risk appetite and stakeholders.</p></article><article><span>02</span><h3>Assess</h3><p>Interviews, structured questionnaires, document reviews and technical workshops.</p></article><article><span>03</span><h3>Prioritise</h3><p>Rank opportunities using value, feasibility, risk, data and organisational readiness.</p></article><article><span>04</span><h3>Roadmap</h3><p>Sequence initiatives across 12–24 months with a detailed first 90 days.</p></article></div>
   <div className="deliverable-panel"><h3>What you receive</h3><ul><li>Executive report with overall maturity and key findings.</li><li>Detailed dimension scores and evidence-based gaps.</li><li>Prioritised AI opportunity register and value-versus-complexity matrix.</li><li>Adoption roadmap, milestones, dependencies and investment considerations.</li></ul></div>
   <FrameworkDownload/>
  </section>
  <section className="section-pad method-summary"><div className="content-intro"><p className="section-kicker">Common advisory deliverables</p><h2>Clear outputs to support decisions.</h2><p>Engagement deliverables are agreed to suit the organisation and may include:</p></div><div className="outcome-grid"><div>Executive assessment and findings</div><div>AI strategy and business case</div><div>Governance and risk framework</div><div>Target architecture and design principles</div><div>Capability and maturity baseline</div><div>Prioritised transformation roadmap</div></div></section>
  <section className="section-pad faq"><div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Before you begin.</h2><p>What to expect from a Navoraa advisory engagement.</p></div><FAQList items={faqs}/></section>
  <CTASection title="Start with the right questions." text="Tell us what decision, assessment or roadmap you need support with. Navoraa will respond within one business day."/>
 </main></SiteShell>;
}

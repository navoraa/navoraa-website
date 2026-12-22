import type { Metadata } from "next";
import { AssessmentDimensions, BreadcrumbStructuredData, CTASection, FAQList, FrameworkDownload, MaturityLevels, PageHero, PathwayCard, ServiceStructuredData, SiteShell } from "../components/site";

export const metadata: Metadata = {
  title: "Enterprise AI Strategy & Transformation Australia",
  description: "A business-led approach to enterprise AI strategy, readiness, governance, secure AI platforms and responsible agentic adoption for Australian organisations.",
  alternates: { canonical: "https://navoraa.com.au/enterprise-ai/" },
  openGraph: { title: "Enterprise AI Transformation | Navoraa", description: "A responsible, business-led path from AI ambition to secure enterprise adoption.", url: "https://navoraa.com.au/enterprise-ai/" },
};

const faqs = [
  { question: "What is Enterprise AI Transformation?", answer: "It is the coordinated work of aligning AI to business strategy, establishing governance and secure architecture, implementing appropriate platforms and solutions, and embedding adoption and operational ownership." },
  { question: "Where should an organisation start with AI?", answer: "Start with the business problem and readiness, not a model or tool. Assess strategy, data, technology, people, operating model, governance and security, then prioritise use cases by value, feasibility, risk and readiness." },
  { question: "Does every organisation need agentic AI?", answer: "No. Agentic AI should be introduced where there is a clear business case, sufficient data and process maturity, proportionate controls and a safe operating model. Workflow automation or a simpler copilot may be more appropriate." },
  { question: "How does Navoraa approach responsible AI?", answer: "We incorporate governance, clear accountability, risk assessment, access boundaries, data protection, human oversight, testing, evaluation and monitoring across the AI lifecycle. The level of control is proportionate to impact and risk." },
  { question: "Which AI technologies does Navoraa work with?", answer: "Navoraa has deep Microsoft ecosystem capability across Microsoft Foundry, Azure OpenAI, Azure AI Search, Azure data and integration services, Microsoft 365 and Copilot. Recommendations remain outcome-led and technology-flexible." },
];

export default function EnterpriseAIPage() {
  return <SiteShell><main>
    <ServiceStructuredData name="Enterprise AI Transformation" serviceType="Enterprise AI strategy, governance and implementation advisory" path="/enterprise-ai/" description="Business-led enterprise AI strategy, readiness, governance, secure platform architecture and responsible adoption for organisations in Perth and across Australia." />
    <BreadcrumbStructuredData items={[{name:"Home",path:"/"},{name:"Enterprise AI",path:"/enterprise-ai/"}]} />
    <PageHero eyebrow="Enterprise AI transformation" title="From AI ambition to governed enterprise capability." lead="Connect strategy, readiness, responsible AI governance, platform architecture and agentic innovation in one practical transformation journey." secondary="Download the AI Readiness Framework" secondaryHref="#framework-download" />
    <section className="section-pad transformation-lifecycle">
      <div className="section-heading"><div><p className="section-kicker">One end-to-end lifecycle</p><h2>Four stages.<br/><span>Three ways to engage.</span></h2></div><p>Navoraa connects the decisions, platforms and operating practices that move AI from isolated experiments into useful, secure and measurable enterprise capability.</p></div>
      <div className="lifecycle-grid">
        <article><span>01</span><h3>Strategy &amp; Readiness</h3><p>Establish business outcomes, understand organisational maturity and prioritise use cases.</p><b>ADVISE</b></article>
        <article><span>02</span><h3>Governance &amp; Architecture</h3><p>Define accountable governance, risk controls, operating model and target architecture.</p><b>ADVISE</b></article>
        <article><span>03</span><h3>Platform &amp; Solutions</h3><p>Build secure AI foundations, integrations and AI or agentic solutions fit for production.</p><b>BUILD</b></article>
        <article><span>04</span><h3>Adoption &amp; Operations</h3><p>Enable people, monitor performance and continuously improve the value and safety of AI.</p><b>EVOLVE</b></article>
      </div>
    </section>
    <section className="section-pad capabilities-section">
      <div className="content-intro"><p className="section-kicker">Transformation capabilities</p><h2>Business-led. Microsoft-enabled. Technology-flexible.</h2><p>We bring strategy and engineering together, using Microsoft capabilities where they best serve the organisation and remaining open to other technologies where requirements demand.</p></div>
      <div className="capability-detail-grid">
        <article><span>01 / ADVISE</span><h3>AI strategy and readiness</h3><p>AI strategy, readiness assessments, use-case discovery, value prioritisation, AI operating models and adoption roadmaps.</p></article>
        <article><span>02 / ADVISE</span><h3>Governance and risk</h3><p>Responsible AI policy, accountability, risk classification, assurance, third-party considerations and controls aligned to relevant frameworks.</p></article>
        <article><span>03 / BUILD</span><h3>AI platforms and architecture</h3><p>Microsoft Foundry and Azure AI foundations, model and data integration, identity, private connectivity, evaluation and lifecycle patterns.</p></article>
        <article><span>04 / BUILD</span><h3>Agentic AI and automation</h3><p>Business workflow agents, enterprise knowledge assistants, integration patterns and multi-agent orchestration where justified by readiness and value.</p></article>
        <article><span>05 / EVOLVE</span><h3>Adoption and intelligent operations</h3><p>Change enablement, usage and outcome measurement, AI operations, monitoring, FinOps and continuous assurance.</p></article>
        <article><span>06 / BUILD + EVOLVE</span><h3>Copilot and workforce enablement</h3><p>Microsoft 365 Copilot readiness, information protection, adoption planning and safe integration into everyday work.</p></article>
      </div>
    </section>
    <section className="section-pad maturity-section">
      <div className="content-intro"><p className="section-kicker">Navoraa-developed intellectual property</p><h2>Navoraa Enterprise AI Readiness Framework.</h2><p>A practical maturity assessment to understand what is in place, where gaps remain and what to do next. The framework is tailored to organisational context and maps to recognised guidance where relevant.</p></div>
      <div className="framework-two-col"><div><h3>Seven dimensions</h3><AssessmentDimensions /></div><div><h3>Five maturity levels</h3><MaturityLevels /></div></div>
      <div className="framework-note"><p>Scoring combines an overall maturity view with individual dimension scores, evidence-based findings and a standard baseline weighting that can be adjusted for industry, priorities and risk profile. Detailed scoring, weightings, questionnaires and assessment tools remain proprietary to Navoraa.</p></div>
      <FrameworkDownload />
    </section>
    <section className="section-pad agentic-section">
      <div className="content-intro"><p className="section-kicker">Agentic AI, applied responsibly</p><h2>Autonomy should follow readiness—not lead it.</h2><p>Agentic AI can coordinate tasks and systems, but production adoption requires bounded authority, clear ownership and dependable oversight. Navoraa helps identify where agents add value and where a simpler solution is safer or more effective.</p></div>
      <div className="use-case-grid">
        <article><h3>Enterprise knowledge and research</h3><p>Agents that retrieve, synthesise and explain trusted organisational knowledge with source awareness and appropriate access controls.</p></article>
        <article><h3>Business process automation</h3><p>Agents that coordinate defined tasks across business systems, escalating exceptions and consequential decisions to people.</p></article>
        <article><h3>IT and cloud operations</h3><p>Operational assistants for investigation, change preparation, service insights and runbook execution within explicit permissions.</p></article>
        <article><h3>Customer and employee services</h3><p>Assistants that support service teams with knowledge, triage and workflow tasks while preserving human ownership of sensitive outcomes.</p></article>
        <article><h3>Multi-agent orchestration</h3><p>Specialised agents coordinating complex processes where evaluation, observability and failure handling can be designed and tested.</p></article>
      </div>
      <div className="guardrail-band"><strong>Enterprise design principles</strong><span>Human oversight</span><span>Approval gates</span><span>Least-privilege access</span><span>Evaluation and testing</span><span>Continuous monitoring</span><span>Clear accountability</span></div>
    </section>
    <section className="section-pad governance-section">
      <div className="content-intro"><p className="section-kicker">Governance and assurance</p><h2>Relevant frameworks. Practical controls.</h2><p>Governance is designed around the organisation, the use case and its risk. Navoraa can map technology and governance advice to recognised references, including:</p></div>
      <div className="framework-reference-grid"><article><h3>ISO/IEC 42001</h3><p>AI management system principles and organisational governance.</p></article><article><h3>NIST AI RMF</h3><p>Govern, Map, Measure and Manage activities for AI risk.</p></article><article><h3>Australian AI guidance</h3><p>Australia's AI ethics principles and relevant public-sector guidance.</p></article><article><h3>Security and privacy</h3><p>Applicable ACSC Essential Eight, ISM and PSPF guidance where relevant to the organisation and engagement.</p></article></div>
      <p className="disclaimer">Navoraa provides technology, architecture and governance advisory services. It does not provide legal advice or formal certification, and an advisory engagement does not guarantee regulatory compliance.</p>
    </section>
    <section className="section-pad pathway-bridge">
      <div className="content-intro"><p className="section-kicker">How we engage</p><h2>Move from clarity to capability.</h2><p>Engage at the stage you need and progress as your organisation is ready.</p></div>
      <div className="pathway-grid">
        <PathwayCard number="01" title="Advise" description="Understand readiness, set direction and make risk-informed decisions." href="/advise/" capabilities={["Enterprise AI readiness","Strategy and operating model","Governance and risk","Target architecture"]}/>
        <PathwayCard number="02" title="Build" description="Establish secure AI foundations and implement the right solutions." href="/build/" capabilities={["AI platforms","Agentic AI solutions","Integration and automation","Secure Azure foundations"]}/>
        <PathwayCard number="03" title="Evolve" description="Embed adoption, improve operations and continually optimise outcomes." href="/evolve/" capabilities={["AI operations","Adoption and evaluation","FinOps and optimisation","Continuous assurance"]}/>
      </div>
    </section>
    <section className="section-pad faq"><div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Enterprise AI, without the hype.</h2><p>Practical answers for leaders considering AI adoption and transformation.</p></div><FAQList items={faqs}/></section>
    <CTASection title="Discuss your enterprise AI opportunity." text="Tell us about your strategic priorities, current challenges or planned initiatives. Navoraa will review your enquiry and respond within one business day."/>
  </main></SiteShell>;
}

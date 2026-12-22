import type { Metadata } from "next";
import { AssessmentDimensions, BreadcrumbStructuredData, CTASection, FAQList, MaturityLevels, PageHero, ServiceStructuredData, SiteShell } from "../components/site";

export const metadata: Metadata = {
  title: "Enterprise AI Readiness Assessment Perth & Australia",
  description: "Assess enterprise AI readiness across strategy, people, operating model, data, technology, governance and security. Receive evidence-based findings and a practical roadmap from Navoraa.",
  alternates: { canonical: "https://navoraa.com.au/enterprise-ai-readiness-assessment/" },
  openGraph: {
    title: "Enterprise AI Readiness Assessment | Navoraa",
    description: "An evidence-led assessment of enterprise AI maturity, opportunities, governance and readiness for organisations in Perth and across Australia.",
    url: "https://navoraa.com.au/enterprise-ai-readiness-assessment/"
  }
};

const faqs = [
  { question: "What is an Enterprise AI Readiness Assessment?", answer: "It is a structured assessment of whether an organisation has the strategy, people, operating model, data, technology, governance and security capabilities needed to adopt AI responsibly and at an appropriate scale." },
  { question: "What does the Navoraa assessment evaluate?", answer: "The Navoraa Enterprise AI Readiness Framework evaluates seven dimensions: AI strategy and business alignment; people, skills and culture; AI operating model and processes; data and information readiness; technology and platform architecture; AI governance, risk and compliance; and security, privacy and responsible AI." },
  { question: "What will our organisation receive?", answer: "Outputs can include an executive assessment report, dimension-level findings, an evidence-based gap register, a prioritised AI opportunity register and a sequenced roadmap with a first 90-day action plan. Final deliverables are agreed during scoping." },
  { question: "How long does an assessment take?", answer: "The duration depends on organisational scale, complexity, risk, evidence availability and stakeholder access. Navoraa confirms the proposed scope, activities and schedule before the engagement begins." },
  { question: "Does the assessment certify regulatory compliance?", answer: "No. It is an advisory maturity and readiness assessment. It can consider relevant standards and guidance, but it is not legal advice, formal certification or a guarantee of compliance." }
];

export default function EnterpriseAIReadinessAssessmentPage() {
  return (
    <SiteShell>
      <main>
        <ServiceStructuredData name="Enterprise AI Readiness Assessment" serviceType="Enterprise AI readiness, maturity assessment and advisory" path="/enterprise-ai-readiness-assessment/" description="An evidence-led assessment of enterprise AI strategy, people, operating model, data, technology, governance and security, with prioritised opportunities and a practical adoption roadmap." />
        <BreadcrumbStructuredData items={[
          { name: "Home", path: "/" },
          { name: "Advise", path: "/advise/" },
          { name: "Enterprise AI Readiness Assessment", path: "/enterprise-ai-readiness-assessment/" }
        ]} />
        <PageHero
          eyebrow="Enterprise AI readiness assessment · Perth and Australia"
          title="Understand your readiness before scaling enterprise AI."
          lead="Establish an evidence-based view of your organisation's AI maturity, identify the capabilities and controls that need attention, and prioritise a responsible path from experimentation to enterprise adoption."
          secondary="Explore the Navoraa framework"
          secondaryHref="/enterprise-ai/#framework-download"
        />
        <section className="section-pad">
          <div className="content-intro">
            <p className="section-kicker">In brief</p>
            <h2>What is an Enterprise AI Readiness Assessment?</h2>
            <p>An Enterprise AI Readiness Assessment evaluates whether an organisation has the business alignment, people, processes, data, technology, governance and security capabilities required to adopt AI responsibly. It identifies current strengths and gaps, tests potential use cases against value and feasibility, and turns the findings into a sequenced adoption roadmap.</p>
            <div className="seo-answer-panel"><strong>Navoraa's approach:</strong> combine stakeholder interviews, structured questionnaires, document review and technical workshops to assess evidence—not just stated ambition. Findings are translated into priorities, accountable actions and a practical first 90-day plan.</div>
          </div>
          <div className="challenge-grid">
            <article><h3>Unclear AI priorities</h3><p>Initiatives compete for attention without a shared view of business value, feasibility, data readiness or risk.</p></article>
            <article><h3>Unknown readiness gaps</h3><p>Leadership may not have a joined-up view of skills, operating ownership, architecture, information and controls.</p></article>
            <article><h3>Proofs of concept that stall</h3><p>Experiments do not progress when production requirements, integration, evaluation and operational accountability are missing.</p></article>
          </div>
        </section>
        <section className="section-pad maturity-section">
          <div className="content-intro">
            <p className="section-kicker">Navoraa Enterprise AI Readiness Framework</p>
            <h2>Seven dimensions. Five maturity levels.</h2>
            <p>The framework provides a consistent structure for evaluating organisational capability while allowing assessment emphasis to reflect business context, industry and risk profile.</p>
          </div>
          <div className="framework-two-col">
            <div><h3>Seven assessment dimensions</h3><AssessmentDimensions /></div>
            <div><h3>Five maturity levels</h3><MaturityLevels /></div>
          </div>
          <div className="framework-note">Each dimension is assessed against evidence and scored on a five-level scale. The assessment also develops an overall maturity view. Baseline weightings may be adjusted where organisational priorities or risk exposure justify a different emphasis. Detailed scoring, weightings, questionnaires and assessment tools remain proprietary to Navoraa.</div>
        </section>
        <section className="section-pad assessment-method">
          <div className="content-intro">
            <p className="section-kicker">Assessment methodology</p>
            <h2>Discover. Assess. Prioritise. Roadmap.</h2>
            <p>The process is collaborative and evidence-led. It combines business and technology perspectives so that recommendations are practical for the organisation's operating environment.</p>
          </div>
          <div className="process-grid">
            <article><span>01</span><h3>Discover</h3><p>Clarify strategic outcomes, stakeholder expectations, operating context, risk appetite and assessment scope.</p></article>
            <article><span>02</span><h3>Assess</h3><p>Evaluate the seven dimensions through interviews, questionnaires, document review and technical workshops.</p></article>
            <article><span>03</span><h3>Prioritise</h3><p>Compare use cases using value, technical feasibility, complexity, risk, data readiness and organisational readiness.</p></article>
            <article><span>04</span><h3>Roadmap</h3><p>Sequence capability uplift and AI opportunities into a 12–24-month direction with a detailed first 90-day plan.</p></article>
          </div>
          <div className="deliverable-panel">
            <h3>Typical assessment outputs</h3>
            <ul>
              <li>Executive assessment report and overall maturity view.</li>
              <li>Evidence-based findings and dimension-level gap register.</li>
              <li>Prioritised AI opportunity register.</li>
              <li>Value-versus-complexity decision matrix.</li>
              <li>Governance, security and platform recommendations.</li>
              <li>Sequenced roadmap, dependencies and first 90-day actions.</li>
            </ul>
          </div>
        </section>
        <section className="section-pad capabilities-section">
          <div className="content-intro">
            <p className="section-kicker">Who benefits</p>
            <h2>Designed for organisations making consequential AI decisions.</h2>
            <p>The assessment can support executives, technology leaders, risk and security teams, data leaders and programme owners who need a shared, evidence-based view before committing to wider adoption.</p>
          </div>
          <div className="seo-topic-grid">
            <article><h3>Government and public sector</h3><p>Consider accountability, information handling, governance, assurance, procurement and public-sector operating requirements.</p></article>
            <article><h3>Resources, mining and energy</h3><p>Consider operational technology boundaries, resilience, integration, safety context, data and scalable platform foundations.</p></article>
            <article><h3>Healthcare and community services</h3><p>Consider privacy, sensitive information, clinical or service workflows, human oversight and dependable digital operations.</p></article>
          </div>
          <p className="disclaimer">Navoraa provides technology, architecture and governance advisory. The assessment is not legal advice, formal certification or a guarantee of regulatory compliance.</p>
        </section>
        <section className="section-pad faq">
          <div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Before you begin.</h2><p>Practical answers about scope, evidence, outputs and the Navoraa readiness approach.</p></div>
          <FAQList items={faqs} />
        </section>
        <CTASection title="Build your AI roadmap on evidence, not assumptions." text="Tell us about your organisation's AI ambitions, current initiatives and key questions. Navoraa will review your enquiry and respond within one business day." />
      </main>
    </SiteShell>
  );
}

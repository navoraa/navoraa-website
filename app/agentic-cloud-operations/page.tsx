import type { Metadata } from "next";
import { BreadcrumbStructuredData, CTASection, FAQList, PageHero, ServiceStructuredData, SiteShell } from "../components/site";

export const metadata: Metadata = {
  title: "Agentic Cloud Operations & AI FinOps Australia",
  description: "Explore controlled agentic cloud operations, Azure and AI FinOps, operational automation, cost visibility and resilience with Navoraa in Perth and across Australia.",
  alternates: { canonical: "https://navoraa.com.au/agentic-cloud-operations/" },
  openGraph: {
    title: "Agentic Cloud Operations & AI FinOps | Navoraa",
    description: "A governed approach to agent-assisted operations, cloud cost management and continuous improvement.",
    url: "https://navoraa.com.au/agentic-cloud-operations/"
  }
};

const faqs = [
  { question: "What are agentic cloud operations?", answer: "Agentic cloud operations use AI agents to support defined operational tasks such as gathering service context, analysing signals, preparing recommendations and coordinating approved workflows. The level of autonomy should be bounded by permissions, evidence, risk and operating controls." },
  { question: "Should an agent be allowed to make production changes?", answer: "Not by default. Read-only investigation and recommendation are sensible starting points. Production changes should use constrained identities, explicit scopes, validation, change controls and human approval appropriate to the risk. Any wider autonomy requires a separately assessed and authorised operating model." },
  { question: "What does AI FinOps include?", answer: "AI FinOps applies financial management and engineering accountability to AI consumption and outcomes. Depending on scope, it can include usage and cost visibility, allocation, budget controls, model and workload optimisation, anomaly review and cost-to-value reporting." },
  { question: "How does this relate to Azure FinOps?", answer: "Azure FinOps connects cloud consumption to business ownership and engineering decisions. It can include allocation, tagging, budgets, usage analysis, rightsizing, architecture optimisation and ongoing governance. AI workloads add considerations such as model usage, token consumption, retrieval, orchestration and evaluation costs." },
  { question: "How does Navoraa keep operational agents safe?", answer: "Design considerations include least-privilege identity, explicit tool permissions, scoped actions, human approval, policy checks, audit trails, evaluation, monitoring, fallback paths and clear ownership. Controls are proportionate to the impact of the task." }
];

export default function AgenticCloudOperationsPage() {
  return (
    <SiteShell>
      <main>
        <ServiceStructuredData name="Agentic Cloud Operations and AI FinOps" serviceType="Agentic cloud operations, AI-assisted automation and FinOps advisory" path="/agentic-cloud-operations/" description="Advisory and engineering for bounded agentic operational workflows, Azure and AI cost visibility, operational governance, monitoring and continuous optimisation." />
        <BreadcrumbStructuredData items={[
          { name: "Home", path: "/" },
          { name: "Evolve", path: "/evolve/" },
          { name: "Agentic Cloud Operations", path: "/agentic-cloud-operations/" }
        ]} />
        <PageHero
          eyebrow="Agentic cloud operations · AI FinOps"
          title="Make cloud operations more intelligent—and more accountable."
          lead="Connect operational insight, controlled automation and financial accountability across cloud and AI environments. Start with bounded, observable tasks and expand autonomy only when the risk, value and controls justify it."
          secondary="Explore Evolve services"
          secondaryHref="/evolve/"
        />
        <section className="section-pad">
          <div className="content-intro">
            <p className="section-kicker">In brief</p>
            <h2>What are agentic cloud operations?</h2>
            <p>Agentic cloud operations use AI agents to support operational workflows such as investigating alerts, gathering service context, analysing configuration or cost signals, preparing remediation recommendations and coordinating approved actions. A responsible design gives agents only the permissions they need, records what they do and keeps people accountable for consequential changes.</p>
            <div className="seo-answer-panel"><strong>Recommended starting point:</strong> begin with read-only investigation and decision support. Introduce execution only for narrow, testable tasks with explicit scope, policy validation, auditability and approval controls suited to the impact of the action.</div>
          </div>
          <div className="challenge-grid">
            <article><h3>Reactive operations</h3><p>Teams spend time collecting context across monitoring, configuration, tickets and runbooks before they can decide what to do.</p></article>
            <article><h3>Cost without ownership</h3><p>Cloud and AI consumption is difficult to connect to workloads, product owners, business value and engineering decisions.</p></article>
            <article><h3>Automation risk</h3><p>Scripts and agents can create operational exposure when permissions, validation, change control and failure handling are unclear.</p></article>
          </div>
        </section>
        <section className="section-pad capabilities-section">
          <div className="content-intro">
            <p className="section-kicker">Operational patterns</p>
            <h2>Progress from insight to controlled action.</h2>
            <p>Different tasks need different levels of authority. The appropriate pattern depends on service criticality, action impact, reversibility and the organisation's control environment.</p>
          </div>
          <div className="capability-detail-grid">
            <article><span>01 / OBSERVE</span><h3>Read-only investigation</h3><p>Gather telemetry, configuration, policy and ticket context to help operators understand incidents and service health.</p></article>
            <article><span>02 / RECOMMEND</span><h3>Evidence-based recommendations</h3><p>Summarise likely causes, identify relevant runbooks and prepare cost, reliability or security improvement options for review.</p></article>
            <article><span>03 / PREPARE</span><h3>Approval-ready change preparation</h3><p>Draft change plans, validate preconditions and assemble evidence while leaving approval and execution with authorised operators.</p></article>
            <article><span>04 / EXECUTE</span><h3>Bounded automation</h3><p>Where approved, execute narrow, reversible actions through constrained identities, policy checks, logging and defined fallbacks.</p></article>
            <article><span>05 / OPTIMISE</span><h3>FinOps and resource optimisation</h3><p>Connect spend, utilisation, architecture and workload ownership to prioritise rightsizing and ongoing cost improvement.</p></article>
            <article><span>06 / ASSURE</span><h3>Continuous control and assurance</h3><p>Monitor action quality, policy compliance, agent performance, cost, exceptions and human intervention requirements.</p></article>
          </div>
        </section>
        <section className="section-pad maturity-section">
          <div className="content-intro">
            <p className="section-kicker">AI FinOps and cost accountability</p>
            <h2>Connect consumption to ownership and value.</h2>
            <p>Cloud and AI financial management is not just a reporting exercise. It connects platform architecture, workload behaviour, commercial decisions and engineering action.</p>
          </div>
          <div className="seo-topic-grid">
            <article><h3>Visibility and allocation</h3><p>Improve tagging, cost grouping, budgets and allocation so that workloads and responsible owners can be identified.</p></article>
            <article><h3>Usage and architecture</h3><p>Review utilisation, model and token consumption, retrieval patterns, orchestration, environments and service configuration.</p></article>
            <article><h3>Optimisation and governance</h3><p>Prioritise rightsizing, workload design, commitment decisions, anomaly response and recurring cost accountability.</p></article>
          </div>
        </section>
        <section className="section-pad responsible-build">
          <p className="section-kicker">Agent guardrails</p>
          <h2>Autonomy with explicit boundaries.</h2>
          <div className="guardrail-grid">
            <div><strong>Least privilege</strong><p>Dedicated identities and minimum permissions for each task and environment.</p></div>
            <div><strong>Scoped execution</strong><p>Approved tools, constrained resources, preconditions and defined change windows.</p></div>
            <div><strong>Human oversight</strong><p>Approval for consequential, security-sensitive or service-impacting actions.</p></div>
            <div><strong>Traceability</strong><p>Evaluation, logs, monitoring, audit trails, exception handling and safe fallback.</p></div>
          </div>
        </section>
        <section className="section-pad evolve-method">
          <div className="content-intro">
            <p className="section-kicker">Navoraa delivery approach</p>
            <h2>Assess the operating model before introducing autonomy.</h2>
            <p>Navoraa works with technology and operations teams to identify suitable tasks, establish controls and define how outcomes will be evaluated.</p>
          </div>
          <div className="process-grid">
            <article><span>01</span><h3>Discover</h3><p>Understand services, workflows, operating constraints, cost drivers and risk exposure.</p></article>
            <article><span>02</span><h3>Prioritise</h3><p>Select high-value tasks with clear boundaries, available evidence and manageable failure impact.</p></article>
            <article><span>03</span><h3>Design and validate</h3><p>Define identities, tools, permissions, approvals, evaluation, logging and fallback behaviour.</p></article>
            <article><span>04</span><h3>Operate and improve</h3><p>Measure quality, exceptions, time saved, cost, control effectiveness and operational outcomes.</p></article>
          </div>
          <div className="deliverable-panel">
            <h3>Typical deliverables</h3>
            <ul>
              <li>Operational readiness and candidate workflow assessment.</li>
              <li>Agent use-case and risk prioritisation register.</li>
              <li>Reference patterns for identity, tools, approvals and logging.</li>
              <li>AI and cloud cost visibility and optimisation backlog.</li>
              <li>Evaluation, monitoring and operational governance approach.</li>
            </ul>
          </div>
        </section>
        <section className="section-pad faq">
          <div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Intelligent operations, safely applied.</h2><p>Answers about autonomy, cloud cost management and operational controls.</p></div>
          <FAQList items={faqs} />
        </section>
        <CTASection title="Improve operational insight, control and cost accountability." text="Tell us about your cloud operations, AI workloads and optimisation priorities. Navoraa will review your enquiry and respond within one business day." />
      </main>
    </SiteShell>
  );
}

import type { Metadata } from "next";
import { BreadcrumbStructuredData, CTASection, FAQList, PageHero, ServiceStructuredData, SiteShell } from "../components/site";

export const metadata: Metadata = {
  title: "Azure AI Platform Architecture & Landing Zones Australia",
  description: "Design secure Azure AI platform foundations, enterprise landing zones, Microsoft Foundry integration, identity, networking, governance and production operations with Navoraa.",
  alternates: { canonical: "https://navoraa.com.au/azure-ai-platform/" },
  openGraph: {
    title: "Azure AI Platform Architecture & Landing Zones | Navoraa",
    description: "Enterprise architecture and engineering for secure, governed Azure AI platforms and production-ready foundations.",
    url: "https://navoraa.com.au/azure-ai-platform/"
  }
};

const faqs = [
  { question: "What is an Azure AI platform foundation?", answer: "It is a governed set of cloud, identity, network, data, security, AI service and operational capabilities that allows teams to build and run AI workloads consistently. The design should reflect workload requirements, data sensitivity, risk and the organisation's existing Azure foundations." },
  { question: "Does an Azure AI platform need a separate landing zone?", answer: "Not in every case. The appropriate design depends on the organisation's existing landing zone, workload boundaries, networking, data classification, regulatory context and operating model. A dedicated platform or workload subscription may be appropriate, but it should be justified by architecture and governance requirements." },
  { question: "Which Microsoft AI services can be included?", answer: "Depending on requirements, architecture may include Microsoft Foundry, Azure OpenAI, Azure AI Search, Azure data and integration services, content safety and monitoring capabilities. Product selection is confirmed during discovery and design." },
  { question: "How is the platform secured?", answer: "Security design can include Microsoft Entra ID, managed identities, least-privilege access, private connectivity where required, policy, secrets management, data protection, logging, threat monitoring and controlled deployment pipelines." },
  { question: "Can Navoraa deliver infrastructure as code?", answer: "Yes. Where appropriate, reusable platform components can be delivered with infrastructure as code, version control, repeatable pipelines, validation and security checks. The implementation approach is agreed during design." }
];

export default function AzureAIPlatformPage() {
  return (
    <SiteShell>
      <main>
        <ServiceStructuredData name="Azure AI Platform and Enterprise Landing Zone Architecture" serviceType="Azure AI platform architecture, landing zone design and implementation" path="/azure-ai-platform/" description="Design and implementation advisory for governed Azure AI platform foundations, enterprise landing zones, identity, networking, data, security, integration and production operations." />
        <BreadcrumbStructuredData items={[
          { name: "Home", path: "/" },
          { name: "Build", path: "/build/" },
          { name: "Azure AI Platform", path: "/azure-ai-platform/" }
        ]} />
        <PageHero
          eyebrow="Azure AI platform architecture · Microsoft Cloud"
          title="Build the foundations for secure enterprise AI."
          lead="Design an Azure AI platform that connects identity, networking, data, AI services, governance and operations—so teams can move beyond isolated experiments with appropriate enterprise controls."
          secondary="Explore Build services"
          secondaryHref="/build/"
        />
        <section className="section-pad">
          <div className="content-intro">
            <p className="section-kicker">In brief</p>
            <h2>What should an enterprise Azure AI platform provide?</h2>
            <p>An enterprise Azure AI platform provides a governed foundation for developing, integrating and operating AI workloads. It brings together identity and access, network connectivity, data and knowledge services, model and AI services, security controls, engineering pipelines, evaluation, monitoring and cost management. The architecture should extend the organisation's cloud foundations rather than introduce unnecessary duplication.</p>
            <div className="seo-answer-panel"><strong>Navoraa's design principle:</strong> start with workload requirements, data sensitivity, threat boundaries and operating ownership. Select platform services and landing-zone patterns only after those constraints are understood.</div>
          </div>
          <div className="challenge-grid">
            <article><h3>Fragmented cloud foundations</h3><p>AI workloads are added without consistent identity, network, policy, environment or operating controls.</p></article>
            <article><h3>Uncontrolled data pathways</h3><p>Data access, retrieval, permissions and information protection are not designed as part of the solution.</p></article>
            <article><h3>Prototype-to-production gaps</h3><p>Teams lack repeatable deployment, evaluation, observability, release and support practices.</p></article>
          </div>
        </section>
        <section className="section-pad capabilities-section">
          <div className="content-intro">
            <p className="section-kicker">Architecture considerations</p>
            <h2>Design the platform as an integrated system.</h2>
            <p>The following capabilities are considered together. Their implementation is tailored to the workload, enterprise architecture, existing landing zones and security requirements.</p>
          </div>
          <div className="capability-detail-grid">
            <article><span>01 / IDENTITY</span><h3>Identity and access</h3><p>Microsoft Entra ID, managed identities, workload identity, privileged access, role design and least-privilege permissions for people and services.</p></article>
            <article><span>02 / NETWORK</span><h3>Network and private connectivity</h3><p>Network segmentation, private endpoints where required, controlled egress, DNS, ingress patterns and connectivity to enterprise data and systems.</p></article>
            <article><span>03 / AI SERVICES</span><h3>Model and AI service foundations</h3><p>Microsoft Foundry, Azure OpenAI and related AI services selected around model requirements, deployment options, governance and workload constraints.</p></article>
            <article><span>04 / DATA</span><h3>Data and enterprise knowledge</h3><p>Azure AI Search, data integration, access trimming, classification, source quality, data lineage and appropriate information protection.</p></article>
            <article><span>05 / GOVERNANCE</span><h3>Security and governance controls</h3><p>Azure Policy, secrets management, logging, monitoring, content safeguards, evaluation, threat considerations and environment separation.</p></article>
            <article><span>06 / ENGINEERING</span><h3>DevSecOps and operations</h3><p>Infrastructure as code, version control, deployment pipelines, test and evaluation workflows, observability, cost controls and operational handover.</p></article>
          </div>
        </section>
        <section className="section-pad build-method">
          <div className="content-intro">
            <p className="section-kicker">Delivery approach</p>
            <h2>From architecture decisions to operable foundations.</h2>
            <p>Navoraa uses a staged design and build approach that fits the organisation's existing Azure platform and governance model.</p>
          </div>
          <div className="process-grid">
            <article><span>01</span><h3>Discover</h3><p>Understand workload requirements, data sensitivity, current landing zones, integration and operating constraints.</p></article>
            <article><span>02</span><h3>Design</h3><p>Define target architecture, identity, network, data, security, governance and service patterns.</p></article>
            <article><span>03</span><h3>Implement</h3><p>Deploy agreed foundations and reusable components with infrastructure as code and controlled pipelines where appropriate.</p></article>
            <article><span>04</span><h3>Transition</h3><p>Validate controls, document operations, transfer knowledge and establish ownership for continuous improvement.</p></article>
          </div>
          <div className="deliverable-panel">
            <h3>Typical deliverables</h3>
            <ul>
              <li>Azure AI platform architecture and design decisions.</li>
              <li>Landing-zone and subscription design recommendations.</li>
              <li>Identity, network, data and security control patterns.</li>
              <li>Infrastructure-as-code modules and deployment pipelines where agreed.</li>
              <li>Platform validation, operational guidance and handover materials.</li>
            </ul>
          </div>
        </section>
        <section className="section-pad responsible-build">
          <p className="section-kicker">Production readiness</p>
          <h2>Secure by design.<br /><span>Operable by default.</span></h2>
          <div className="guardrail-grid">
            <div><strong>Least privilege</strong><p>Constrain user, workload and agent permissions to their intended purpose.</p></div>
            <div><strong>Data boundaries</strong><p>Respect classification, access controls, retention and information protection requirements.</p></div>
            <div><strong>Evaluation</strong><p>Test quality, groundedness, safety, performance and regression before release.</p></div>
            <div><strong>Observability</strong><p>Monitor service health, usage, cost, latency, failures and operational ownership.</p></div>
          </div>
        </section>
        <section className="section-pad faq">
          <div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Azure AI platform questions.</h2><p>Architecture decisions to consider before moving AI workloads into production.</p></div>
          <FAQList items={faqs} />
        </section>
        <CTASection title="Design an AI platform that is ready for enterprise use." text="Tell us about your Azure environment, AI workloads and platform requirements. Navoraa will review your enquiry and respond within one business day." />
      </main>
    </SiteShell>
  );
}

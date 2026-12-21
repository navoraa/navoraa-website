import type { Metadata } from "next";
import { CTASection, FAQList, PageHero, PathwayCard, SiteShell } from "./components/site";

export const metadata: Metadata = {
  title: "Enterprise AI Transformation, Azure Cloud & Security Consulting Perth",
  description: "Navoraa helps Australian organisations turn enterprise AI ambition into secure, scalable and measurable outcomes through strategy, governance, Microsoft Cloud architecture and accountable delivery.",
  alternates: { canonical: "https://navoraa.com.au/" },
  openGraph: { title: "Turning Enterprise AI Ambition into Intelligent Business Outcomes | Navoraa", description: "Independent enterprise AI strategy, governance, Microsoft Cloud architecture and agentic innovation for Australian organisations.", url: "https://navoraa.com.au/" },
};

const faqs = [
  { question: "How does Navoraa help organisations get started with enterprise AI?", answer: "We begin with business priorities and organisational readiness. An assessment considers strategy, people, operating model, data, technology, governance and security, then identifies opportunities and a practical adoption roadmap." },
  { question: "Does Navoraa only work with Microsoft technologies?", answer: "Navoraa is Microsoft-led and ecosystem-enabled, with deep Azure, Microsoft Foundry, Azure OpenAI, Azure AI Search, Microsoft 365 and Copilot capability. Recommendations remain aligned to client needs and can include other technologies where appropriate." },
  { question: "Where does Navoraa deliver its services?", answer: "Navoraa is based in Perth, Western Australia, with services available to organisations across WA and Australia." },
  { question: "Does Navoraa publish fixed service prices?", answer: "No. Engagements are scoped around business outcomes, organisational complexity, risk, delivery requirements and the capabilities needed." },
];

export default function HomePage() {
  const org = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": "https://navoraa.com.au/#organization", name: "Navoraa Pty Ltd", url: "https://navoraa.com.au/", email: "lead@navoraa.com.au", description: "Perth-based enterprise AI, Microsoft Cloud, security and platform engineering consultancy serving organisations across Australia.", areaServed: [{ "@type": "AdministrativeArea", name: "Western Australia" }, { "@type": "Country", name: "Australia" }] },
      { "@type": "WebSite", "@id": "https://navoraa.com.au/#website", name: "Navoraa", url: "https://navoraa.com.au/", inLanguage: "en-AU" }
    ]
  };
  return <SiteShell><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
    <PageHero eyebrow="Enterprise AI transformation · Perth and Australia" title="Turning Enterprise AI Ambition into Intelligent Business Outcomes." lead="Combining enterprise AI strategy, governance, Microsoft Cloud architecture and agentic innovation, we help organisations turn emerging technology into secure, scalable and measurable business outcomes." secondary="Explore the transformation journey" secondaryHref="/enterprise-ai/" />
    <section className="brand-promise section-pad">
      <p className="section-kicker">The Navoraa promise</p>
      <div className="brand-promise-grid"><h2>Independent Advice.<br /><span>Purposeful Architecture.</span><br />Accountable Delivery.</h2><div><p className="lead-copy">Enterprise transformation needs more than technology selection. It needs clear decisions, sound architecture and accountable execution.</p><p>Navoraa works alongside leadership and technology teams to connect business intent, governance, engineering and operational ownership—without losing sight of the outcomes that matter.</p></div></div>
    </section>

    <section className="journey-section section-pad">
      <div className="section-heading"><div><p className="section-kicker light">Enterprise AI transformation</p><h2>One connected journey.<br /><span>Three ways to engage.</span></h2></div><p>From strategy and readiness through secure implementation to adoption and continuous improvement, Navoraa connects the full AI transformation lifecycle.</p></div>
      <div className="journey-grid">
        <article><span>01</span><h3>Strategy &amp; Readiness</h3><p>Clarify priorities, organisational maturity, opportunity and a responsible adoption path.</p><b>Advise</b></article>
        <article><span>02</span><h3>Governance &amp; Architecture</h3><p>Shape operating models, risk controls, platform architecture and enterprise guardrails.</p><b>Advise</b></article>
        <article><span>03</span><h3>Platform &amp; Solutions</h3><p>Build secure AI foundations, integrate systems and develop fit-for-purpose AI solutions.</p><b>Build</b></article>
        <article><span>04</span><h3>Adoption &amp; Operations</h3><p>Embed adoption, monitor performance and continuously improve outcomes and controls.</p><b>Evolve</b></article>
      </div>
      <a className="text-link light-link" href="/enterprise-ai/">Explore Enterprise AI Transformation <span>↗</span></a>
    </section>

    <section className="pathways-section section-pad">
      <div className="content-intro"><p className="section-kicker">How Navoraa engages</p><h2>Advice that carries through to delivery.</h2><p>Engage at the point you need. Move across the pathways as your priorities and capabilities evolve.</p></div>
      <div className="pathway-grid">
        <PathwayCard number="01" title="Advise" description="Independent guidance to make confident decisions, understand readiness and set a realistic direction." href="/advise/" capabilities={["AI strategy and readiness","Governance and risk advisory","Cloud and M365 assessments","Architecture and roadmaps"]} />
        <PathwayCard number="02" title="Build" description="Secure, reusable platforms and AI solutions designed for enterprise integration and operations." href="/build/" capabilities={["AI platforms and landing zones","Agentic AI and automation","Azure cloud foundations","Copilot and M365 enablement"]} />
        <PathwayCard number="03" title="Evolve" description="Improve performance, control, reliability and the value realised from technology investments." href="/evolve/" capabilities={["Agentic cloud operations","AI FinOps and optimisation","Platform engineering","Cyber resilience and improvement"]} />
      </div>
    </section>

    <section className="capability-band section-pad">
      <div><p className="section-kicker light">Microsoft-led · Ecosystem-enabled</p><h2>Enterprise AI, engineered for real operating environments.</h2><p>From Microsoft Foundry, Azure OpenAI and Azure AI Search to Copilot, integration and secure cloud foundations, technology choices are shaped by business value, data, risk and readiness—not novelty.</p></div>
      <div className="capability-tags"><span>AI strategy &amp; governance</span><span>AI platforms &amp; architecture</span><span>Agentic AI &amp; workflow</span><span>Microsoft 365 &amp; Copilot</span><span>Cloud security &amp; FinOps</span></div>
    </section>

    <section className="sectors-section section-pad">
      <div className="content-intro"><p className="section-kicker">Industry context</p><h2>Built for complex, consequential environments.</h2><p>Navoraa works across a balanced range of sectors, adapting technology and governance decisions to each organisation's operating context.</p></div>
      <div className="sector-grid">
        <article><span>01</span><h3>Government &amp; public sector</h3><p>Enterprise architecture, secure platforms, integration, data and responsible AI in accountable operating environments.</p></article>
        <article><span>02</span><h3>Resources, mining &amp; energy</h3><p>Resilient platforms, operational integration, cloud engineering and intelligent capability for complex environments.</p></article>
        <article><span>03</span><h3>Healthcare &amp; community services</h3><p>Governed AI adoption, information protection, integration and dependable digital services.</p></article>
      </div>
    </section>

    <section className="experience-section section-pad">
      <div className="experience-intro"><p className="section-kicker">Delivery experience</p><h2>Practical experience across complex programmes.</h2><p>Examples below reflect the founder's prior professional engagements and experience. They are not presented as projects delivered by Navoraa, and no client endorsement is implied.</p></div>
      <div className="experience-grid">
        <article><span>Energy &amp; critical infrastructure</span><h3>Virtual power plant platform</h3><p>Experience contributing to cloud-native platform engineering for an energy-sector virtual power plant, including Kubernetes-based application environments.</p></article>
        <article><span>Government &amp; integration</span><h3>Enterprise integration platform</h3><p>Experience shaping integration capability across API management, serverless compute, messaging, event-driven services and workflow orchestration.</p></article>
        <article><span>Healthcare &amp; AI</span><h3>AI platform foundations</h3><p>Experience contributing to AI platform strategy and architecture in a healthcare setting, with attention to secure foundations and operational readiness.</p></article>
      </div>
    </section>

    <section className="credibility-section section-pad">
      <div><p className="section-kicker">Leadership and capability</p><h2>Senior architecture judgement.<br /><span>Accountable delivery focus.</span></h2></div>
      <div className="credential-list"><p><strong>25+ years</strong> across enterprise cloud, AI, infrastructure and security.</p><p><strong>Azure Solutions Architect Expert</strong> and <strong>Microsoft Certified Trainer</strong>.</p><p><strong>MBA in Information Technology</strong> with experience across government, healthcare and energy.</p><a className="text-link" href="/about/">Meet the founder and learn how Navoraa works <span>↗</span></a></div>
    </section>

    <section className="faq section-pad">
      <div className="faq-intro"><p className="section-kicker">Common questions</p><h2>Clear answers for your next AI decision.</h2><p>How Navoraa approaches enterprise AI, Microsoft technologies and engagement scope.</p></div>
      <FAQList items={faqs} />
    </section>
    <CTASection />
  </main></SiteShell>;
}

import type { ReactNode } from "react";

const links = [
  ["Enterprise AI", "/enterprise-ai/"],
  ["Advise", "/advise/"],
  ["Build", "/build/"],
  ["Evolve", "/evolve/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <a href="/" className="brand" aria-label="Navoraa home">
        <img className="brand-logo" src="/brand/navoraa-logo.png" alt="Navoraa" width="190" height="58" />
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="/contact/">Discuss Your AI Opportunity <span aria-hidden="true">↗</span></a>
      <details className="mobile-menu">
        <summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary>
        <nav aria-label="Mobile navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          <a className="mobile-menu-cta" href="/contact/">Discuss Your AI Opportunity ↗</a>
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a href="/" className="brand" aria-label="Navoraa home">
          <img className="brand-logo footer-logo" src="/brand/navoraa-logo.png" alt="Navoraa" width="190" height="58" />
        </a>
        <p>Independent Advice. Purposeful Architecture. Accountable Delivery.</p>
      </div>
      <div className="footer-links">
        <div><strong>Navigate</strong><a href="/enterprise-ai/">Enterprise AI</a><a href="/advise/">Advise</a><a href="/build/">Build</a><a href="/evolve/">Evolve</a></div>
        <div><strong>Navoraa</strong><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy-policy/">Privacy Policy</a></div>
      </div>
      <div className="footer-contact"><strong>Start a conversation</strong><a href="mailto:lead@navoraa.com.au">lead@navoraa.com.au</a><span>Perth, Western Australia</span><span>Working with organisations across Australia</span></div>
      <small>© 2026 Navoraa Pty Ltd. All rights reserved.</small>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}

export function PageHero({ eyebrow, title, lead, primary = "Discuss Your AI Opportunity", secondary = "Explore our services", secondaryHref = "/advise/" }: {
  eyebrow: string; title: string; lead: string; primary?: string; secondary?: string; secondaryHref?: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" />
      <div className="page-hero-content">
        <p className="eyebrow"><span />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-lead">{lead}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="/contact/">{primary} <span aria-hidden="true">↗</span></a>
          <a className="button button-ghost" href={secondaryHref}>{secondary}</a>
        </div>
      </div>
      <div className="page-hero-mark" aria-hidden="true"><span>N</span><i></i><i></i><i></i></div>
    </section>
  );
}

export function SectionIntro({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <div className="content-intro"><p className="section-kicker">{eyebrow}</p><h2>{title}</h2><p>{intro}</p></div>;
}

export function PathwayCard({ number, title, description, href, capabilities }: {
  number: string; title: string; description: string; href: string; capabilities: string[];
}) {
  return (
    <article className="pathway-card">
      <div className="card-top"><span>{number}</span><span className="pathway-arrow" aria-hidden="true">↗</span></div>
      <h3>{title}</h3><p>{description}</p>
      <ul>{capabilities.map(item => <li key={item}>{item}</li>)}</ul>
      <a href={href}>Explore {title} <span aria-hidden="true">↗</span></a>
    </article>
  );
}

export function FAQList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="faq-list">{items.map((item, index) => (
    <details key={item.question} open={index === 0}>
      <summary>{item.question}<span aria-hidden="true">+</span></summary>
      <p>{item.answer}</p>
    </details>
  ))}</div>;
}

export function CTASection({ title = "Turn your next AI decision into a clear plan.", text = "Tell us what you are working through. Navoraa will review your enquiry and respond within one business day." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band section-pad">
      <div><p className="section-kicker light">Start a conversation</p><h2>{title}</h2><p>{text}</p></div>
      <a className="button button-primary" href="/contact/">Discuss Your AI Opportunity <span aria-hidden="true">↗</span></a>
    </section>
  );
}

const frameworkResponse = "Thank you for your interest in the Navoraa Enterprise AI Readiness Framework.\n\nYou can access the 4-page overview here:\nhttps://navoraa.com.au/downloads/navoraa-enterprise-ai-readiness-framework-overview.pdf\n\nThe guide explains the seven assessment dimensions, five maturity levels and four-stage assessment approach. The detailed scoring model, weightings, questionnaires and delivery tools remain proprietary to Navoraa.\n\nFor a conversation about your organisation's AI readiness, email lead@navoraa.com.au.\n\nNavoraa Pty Ltd";

export function FrameworkDownload() {
  return (
    <div className="framework-download" id="framework-download">
      <div className="framework-download-copy">
        <p className="section-kicker">Download the overview</p>
        <h3>Understand your organisation's AI readiness.</h3>
        <p>Receive the 4-page Navoraa framework overview by email. It introduces the seven assessment dimensions, five maturity levels and the assessment approach without disclosing the proprietary scoring model or tools.</p>
        <div className="framework-points"><span>4-page professional guide</span><span>Seven assessment dimensions</span><span>Five maturity levels</span></div>
      </div>
      <form className="capture-form" action="https://formsubmit.co/lead@navoraa.com.au" method="POST">
        <input type="hidden" name="_subject" value="New Navoraa AI Readiness Framework download request" />
        <input type="hidden" name="_next" value="https://navoraa.com.au/framework-request-received/" />
        <input type="hidden" name="_autoresponse" value={frameworkResponse} />
        <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label>Full name<input type="text" name="name" autoComplete="name" required /></label>
        <label>Work email<input type="email" name="email" autoComplete="email" required /></label>
        <label>Organisation<input type="text" name="organisation" autoComplete="organization" required /></label>
        <p className="capture-privacy">We will email the guide and may contact you about your AI readiness enquiry. This does not subscribe you to marketing communications. See our <a href="/privacy-policy/">Privacy Policy</a>.</p>
        <button className="button button-primary" type="submit">Email me the framework <span aria-hidden="true">↗</span></button>
      </form>
    </div>
  );
}

export function MaturityLevels() {
  const levels = [
    ["01", "Initial", "Ad hoc experimentation; limited ownership, controls or repeatability."],
    ["02", "Emerging", "Early initiatives with foundational roles and guardrails taking shape."],
    ["03", "Developing", "Defined strategy, governance and repeatable practices in selected areas."],
    ["04", "Advanced", "Integrated capabilities, measurable outcomes and actively managed risks."],
    ["05", "Optimised", "Enterprise-wide AI operating model with continuous improvement."],
  ];
  return <div className="maturity-grid">{levels.map(([number, title, description]) => (
    <article className="maturity-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>
  ))}</div>;
}

export function AssessmentDimensions() {
  const dimensions = [
    "AI Strategy and Business Alignment",
    "People, Skills and Culture",
    "AI Operating Model and Processes",
    "Data and Information Readiness",
    "Technology and Platform Architecture",
    "AI Governance, Risk and Compliance",
    "Security, Privacy and Responsible AI",
  ];
  return <ol className="dimension-list">{dimensions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol>;
}


type StructuredDataProps = { data: Record<string, unknown> };

export function StructuredData({ data }: StructuredDataProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function ServiceStructuredData({
  name,
  description,
  serviceType,
  path
}: {
  name: string;
  description: string;
  serviceType: string;
  path: string;
}) {
  const url = \`https://navoraa.com.au\${path}\`;
  return (
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": \`\${url}#service\`,
      name,
      description,
      serviceType,
      url,
      provider: { "@id": "https://navoraa.com.au/#organization" },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Perth, Western Australia" },
        { "@type": "AdministrativeArea", name: "Western Australia" },
        { "@type": "Country", name: "Australia" }
      ]
    }} />
  );
}

export function BreadcrumbStructuredData({ items }: { items: { name: string; path: string }[] }) {
  return (
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: \`https://navoraa.com.au\${item.path}\`
      }))
    }} />
  );
}

export function PersonStructuredData() {
  return (
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://navoraa.com.au/about/#amit-kumar",
      name: "Amit Kumar",
      jobTitle: "Founder and Principal Consultant",
      description: "Enterprise cloud, AI, infrastructure and security leader with more than 25 years of professional experience.",
      worksFor: { "@id": "https://navoraa.com.au/#organization" },
      sameAs: ["https://navoraa.github.io/amit-profile/"]
    }} />
  );
}

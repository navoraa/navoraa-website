import type { Metadata } from "next";
import { CTASection, PageHero, PersonStructuredData, SiteShell } from "../components/site";
export const metadata: Metadata = {
 title: "About Navoraa | Independent AI & Microsoft Cloud Consultancy Perth",
 description: "Meet Navoraa, an independent Perth enterprise AI and Microsoft Cloud consultancy led by founder Amit Kumar, with 25+ years of professional technology experience.",
 alternates: { canonical: "https://navoraa.com.au/about/" },
};
export default function AboutPage() {
 const stages = [
  ["01","Discover","Understand the business context, outcomes, stakeholders and constraints."],
  ["02","Assess","Evaluate maturity, current-state capability, dependencies and risk."],
  ["03","Define","Agree target outcomes, scope, success measures and delivery priorities."],
  ["04","Design","Develop solution architecture, governance, controls and delivery plans."],
  ["05","Build","Implement platforms, solutions and capabilities using sound engineering practices."],
  ["06","Transition","Enable adoption, operational ownership, knowledge transfer and handover."],
  ["07","Optimise","Measure outcomes, improve performance and refine the operating model."],
 ];
 return <SiteShell><main>
  <PersonStructuredData />
  <PageHero eyebrow="About Navoraa" title="Independent thinking. Purposeful architecture. Accountable delivery." lead="Navoraa is an independent Perth-based consultancy helping organisations make consequential cloud and AI decisions—and turn them into secure, scalable and operable outcomes." secondary="Explore how we work" secondaryHref="#methodology"/>
  <section className="section-pad about-founder">
   <div className="founder-photo"><img src="/about/amit-kumar.jpg" alt="Amit Kumar, founder and principal consultant of Navoraa" width="1080" height="1616"/><span>Founder &amp; Principal Consultant</span></div>
   <div className="founder-copy"><p className="section-kicker">Founder perspective</p><h2>Senior architecture judgement, grounded in delivery experience.</h2>
    <p className="lead-copy">Navoraa is led by Amit Kumar, an enterprise cloud, AI, infrastructure and security leader with more than 25 years of experience helping organisations navigate complex technology decisions.</p>
    <p>Amit's professional experience spans government, healthcare and energy. It includes enterprise architecture, Microsoft Azure, AWS, Microsoft 365, hybrid infrastructure, security, platform engineering, DevSecOps, integration and enterprise AI. He combines executive advisory with practical architecture and delivery experience.</p>
    <div className="credential-badges"><span>25+ years' experience</span><span>Azure Solutions Architect Expert</span><span>Microsoft Certified Trainer</span><span>MBA · Information Technology</span></div>
    <a className="text-link" href="https://navoraa.github.io/amit-profile/" target="_blank" rel="noreferrer">View the full professional profile <span>↗</span></a>
   </div>
  </section>
  <section className="section-pad values-section">
   <div className="content-intro"><p className="section-kicker">What guides us</p><h2>Independent Advice. Purposeful Architecture. Accountable Delivery.</h2><p>These are not just words. They describe how Navoraa approaches recommendations, design decisions and delivery responsibility.</p></div>
   <div className="values-grid"><article><span>01</span><h3>Independent Advice</h3><p>Recommendations are shaped by client outcomes, context, constraints and long-term interests—not by a vendor quota or pre-selected product.</p></article><article><span>02</span><h3>Purposeful Architecture</h3><p>Architecture connects business intent with secure, scalable and operable technology choices that can adapt as needs change.</p></article><article><span>03</span><h3>Accountable Delivery</h3><p>Clear scope, practical engineering, transparent decisions and operational handover keep delivery connected to the outcomes promised.</p></article></div>
  </section>
  <section className="section-pad methodology-section" id="methodology">
   <div className="content-intro"><p className="section-kicker">Navoraa Transformation Delivery Framework</p><h2>A consistent path from discovery through to optimisation.</h2><p>Our overarching methodology is applied across Advise, Build and Evolve, with activities and outputs tailored to each engagement.</p></div>
   <div className="methodology-list">{stages.map(([n,title,desc])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
  </section>
  <section className="section-pad sectors-section">
   <div className="content-intro"><p className="section-kicker">Experience and industry context</p><h2>Experience shaped by complex environments.</h2><p>Founder experience across sectors informs Navoraa's approach to risk, architecture and delivery. Prior engagements are not represented as Navoraa projects unless explicitly agreed and authorised.</p></div>
   <div className="sector-grid"><article><span>01</span><h3>Government and public sector</h3><p>Governance, integration, enterprise platforms and accountable delivery in public-sector environments.</p></article><article><span>02</span><h3>Resources, mining and energy</h3><p>Cloud-native platforms, engineering capability, operational integration and resilience.</p></article><article><span>03</span><h3>Healthcare and community services</h3><p>Secure AI foundations, sensitive information, integration and reliable digital services.</p></article></div>
   <p className="experience-disclaimer">Project examples and delivery experience referenced on this website relate to the founder's previous professional engagements unless expressly identified as Navoraa work. No client endorsement is implied.</p>
  </section>
  <section className="section-pad partnership-credential"><div><p className="section-kicker">Microsoft ecosystem</p><h2>Microsoft-led. Ecosystem-enabled.</h2><p>Navoraa brings Microsoft cloud, AI, security and productivity platform expertise to client outcomes, while retaining the independence to recommend the right approach for each environment.</p></div><div className="microsoft-partner"><span className="ms-mark" aria-hidden="true"><i/><i/><i/><i/></span><span className="ms-name">Microsoft<br/><b>Partner</b></span></div></section>
  <CTASection title="Work with an independent architecture partner." text="Start a conversation about your strategic priorities, platform challenges or transformation goals. Navoraa will respond within one business day."/>
 </main></SiteShell>;
}

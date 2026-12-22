import type { Metadata } from "next";
import { SiteShell } from "../components/site";
export const metadata: Metadata = {
 title: "Contact Navoraa | Enterprise AI Consultants Perth",
 description: "Contact Navoraa in Perth to discuss enterprise AI strategy, AI readiness, Azure architecture, agentic AI, cloud security and platform engineering.",
 alternates: { canonical: "https://navoraa.com.au/contact/" },
};
const response = "Thank you for contacting Navoraa. Your enquiry has been received. A member of the Navoraa team will review your requirements and respond within one business day.\n\nIf your enquiry is urgent, email lead@navoraa.com.au.\n\nNavoraa Pty Ltd";
export default function ContactPage() {
 return <SiteShell><main>
  <section className="page-hero contact-hero"><div className="page-hero-glow"/><div className="page-hero-content"><p className="eyebrow"><span/>Start a conversation</p><h1>Discuss your AI opportunity.</h1><p className="page-hero-lead">Whether you are shaping an enterprise AI strategy, strengthening cloud foundations or improving technology operations, tell us what you are working through.</p></div></section>
  <section className="section-pad contact-page-layout">
   <div className="contact-intro"><p className="section-kicker">How we can help</p><h2>Start with the challenge. We will help clarify the next step.</h2><p>Navoraa works with enterprise, mid-market and public-sector organisations across Perth, Western Australia and Australia. Share some context and we will review your enquiry.</p><div className="response-promise"><strong>Response commitment</strong><span>A member of the Navoraa team will review your enquiry and respond within one business day.</span></div><div className="contact-direct"><strong>Email</strong><a href="mailto:lead@navoraa.com.au">lead@navoraa.com.au</a><span>Perth, Western Australia · Working nationally</span></div></div>
   <form className="contact-form" action="https://formsubmit.co/lead@navoraa.com.au" method="POST">
    <input type="hidden" name="_subject" value="New Navoraa website enquiry"/>
    <input type="hidden" name="_replyto" value=""/>
    <input type="hidden" name="_template" value="table"/>
    <input type="hidden" name="_next" value="https://navoraa.com.au/thank-you/"/>
    <input type="hidden" name="_autoresponse" value={response}/>
    <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <div className="form-row"><label>Full name<input type="text" name="name" autoComplete="name" required/></label><label>Work email<input type="email" name="email" autoComplete="email" required/></label></div>
    <label>Organisation<input type="text" name="organisation" autoComplete="organization" required/></label>
    <label>Area of interest<select name="area_of_interest" required defaultValue=""><option value="" disabled>Select a pathway</option><option value="Advise">Advise — strategy, readiness, governance and architecture</option><option value="Build">Build — AI platforms, agentic solutions and cloud foundations</option><option value="Evolve">Evolve — intelligent operations, FinOps and optimisation</option><option value="Other / Not sure">Other / Not sure</option></select></label>
    <label>How can we help?<textarea name="message" rows={6} placeholder="Briefly describe your priorities, challenge or planned initiative…" required/></label>
    <div className="form-submit"><p>By submitting this form, you ask Navoraa to use your details to respond to this enquiry. Read our <a href="/privacy-policy/">Privacy Policy</a>.</p><button className="button button-primary" type="submit">Send enquiry <span aria-hidden="true">↗</span></button></div>
   </form>
  </section>
 </main></SiteShell>;
}

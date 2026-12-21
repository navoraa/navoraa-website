import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site";
export const metadata: Metadata = { title: "Enquiry received", robots: { index: false, follow: false } };
export default function ThankYouPage() {
 return <><SiteHeader/><main className="confirmation-page"><section className="confirmation-card"><p className="section-kicker light">Enquiry received</p><h1>Thank you for starting the conversation.</h1><p>Your message has been submitted to Navoraa. A member of the team will review your enquiry and respond within one business day.</p><a className="button button-primary" href="/">Return to Navoraa <span aria-hidden="true">↗</span></a></section></main><SiteFooter/></>;
}

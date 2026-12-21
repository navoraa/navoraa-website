import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site";
export const metadata: Metadata = { title: "Framework request received", robots: { index: false, follow: false } };
export default function FrameworkRequestReceivedPage() {
 return <><SiteHeader/><main className="confirmation-page"><section className="confirmation-card"><p className="section-kicker light">Request received</p><h1>Your framework overview is on its way.</h1><p>We have received your request. Please check your inbox for an email from Navoraa containing the PDF link. If it does not arrive, check your junk folder or contact lead@navoraa.com.au.</p><p className="confirmation-note">Your details may be used for a relevant personal follow-up about your AI readiness request. They will not automatically be added to a marketing subscription.</p><a className="button button-primary" href="/enterprise-ai/">Explore Enterprise AI <span aria-hidden="true">↗</span></a></section></main><SiteFooter/></>;
}

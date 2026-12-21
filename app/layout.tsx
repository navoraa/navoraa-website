import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://navoraa.com.au";
const description = "Navoraa helps Australian organisations turn enterprise AI ambition into secure, scalable and measurable business outcomes through strategy, governance, Microsoft Cloud architecture and accountable delivery.";
const analyticsToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: { default: "Navoraa | Enterprise AI Transformation, Cloud & Security", template: "%s | Navoraa" },
 description,
 applicationName: "Navoraa",
 authors: [{ name: "Navoraa", url: siteUrl }],
 creator: "Navoraa",
 publisher: "Navoraa",
 keywords: ["enterprise AI consulting Perth","enterprise AI transformation Australia","AI readiness assessment","AI governance Australia","Microsoft Foundry","Azure OpenAI","Azure AI Search","Agentic AI consulting","Azure consulting Perth","Microsoft Cloud Adoption Framework assessment","Azure landing zone","Microsoft 365 Copilot adoption","cloud security","FinOps Australia"],
 alternates: { canonical: siteUrl },
 robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
 openGraph: { type: "website", locale: "en_AU", url: siteUrl, siteName: "Navoraa", title: "Turning Enterprise AI Ambition into Intelligent Business Outcomes | Navoraa", description },
 twitter: { card: "summary_large_image", title: "Navoraa | Enterprise AI Transformation", description },
 category: "technology consulting",
 icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en-AU"><body>{children}
  {analyticsToken ? <Script id="cloudflare-web-analytics" src="https://static.cloudflareinsights.com/beacon.min.js" strategy="afterInteractive" data-cf-beacon={JSON.stringify({token:analyticsToken})}/> : null}
 </body></html>;
}

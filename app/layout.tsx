import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://navoraa.com.au";
const description = "Independent enterprise AI, Microsoft Cloud and architecture consulting in Perth, Western Australia. Navoraa helps organisations assess readiness, govern risk and deliver secure, scalable technology outcomes.";
const analyticsToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

const globalStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://navoraa.com.au/#organization",
      name: "Navoraa Pty Ltd",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: "https://navoraa.com.au/brand/navoraa-logo.png"
      },
      email: "lead@navoraa.com.au",
      description,
      areaServed: [
        { "@type": "AdministrativeArea", name: "Perth, Western Australia" },
        { "@type": "AdministrativeArea", name: "Western Australia" },
        { "@type": "Country", name: "Australia" }
      ],
      founder: { "@id": "https://navoraa.com.au/about/#amit-kumar" },
      knowsAbout: [
        "Enterprise AI strategy and readiness",
        "AI governance and responsible AI",
        "Microsoft Azure architecture",
        "Microsoft Foundry and Azure AI",
        "Azure landing zones",
        "Agentic AI and workflow automation",
        "Cloud FinOps and platform engineering",
        "Cloud security and resilience"
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Business enquiries",
        email: "lead@navoraa.com.au",
        availableLanguage: ["English"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://navoraa.com.au/#website",
      name: "Navoraa",
      url: siteUrl,
      inLanguage: "en-AU",
      publisher: { "@id": "https://navoraa.com.au/#organization" }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Enterprise AI & Microsoft Cloud Consulting Perth | Navoraa", template: "%s | Navoraa" },
  description,
  applicationName: "Navoraa",
  authors: [{ name: "Navoraa", url: siteUrl }],
  creator: "Navoraa",
  publisher: "Navoraa",
  alternates: { canonical: siteUrl },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "Navoraa",
    title: "Enterprise AI & Microsoft Cloud Consulting Perth | Navoraa",
    description
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise AI & Microsoft Cloud Consulting Perth | Navoraa",
    description
  },
  category: "technology consulting",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = JSON.stringify(globalStructuredData).replace(/</g, "\\u003c");
  return (
    <html lang="en-AU">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
        {children}
        {analyticsToken ? (
          <Script
            id="cloudflare-web-analytics"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}

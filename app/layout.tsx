import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--playfair-display",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Mohamed Saeed Ali | IT Systems Administrator & Infrastructure Specialist",
  description:
    "IT Systems Administrator specialising in Windows Server, Active Directory, Sophos Firewall, Veeam Backup & Replication, and Microsoft Dynamics AX 2012. Available for full-time, contract, and remote opportunities.",
  keywords: [
    "IT Systems Administrator",
    "Windows Server Administrator",
    "Active Directory Engineer",
    "Sophos Firewall",
    "Veeam Backup",
    "Infrastructure Specialist",
    "Network Security",
    "PowerShell",
    "Disaster Recovery",
    "ERP Support",
    "Microsoft Dynamics AX",
    "Mohamed Saeed Ali",
  ],
  openGraph: {
    title: "Mohamed Saeed Ali - IT Systems Administrator",
    description:
      "3+ years enterprise infrastructure experience. Windows Server · AD · Sophos · Veeam. Open to new opportunities.",
    url: "https://yourdomain.com",
    siteName: "Mohamed Saeed Ali Portfolio",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Saeed Ali | IT Systems Administrator",
    description: "Infrastructure & Security Specialist. Open to new opportunities.",
    images: ["/og-cover.jpg"],
  },
  alternates: {
    canonical: "https://yourdomain.com",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Saeed Ali",
  jobTitle: "IT Systems Administrator",
  description:
    "Infrastructure and Security Specialist with expertise in Windows Server, Active Directory, Sophos Firewall, and Veeam Backup & Replication.",
  email: "mohamedelkorady94@gmail.com",
  telephone: "+201283575599",
  url: "https://yourdomain.com",
  sameAs: ["https://linkedin.com/in/mohamedelkorady"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Banha",
    addressCountry: "EG",
  },
  knowsAbout: [
    "Windows Server Administration",
    "Active Directory",
    "Group Policy",
    "Sophos Firewall",
    "Veeam Backup and Replication",
    "Microsoft Dynamics AX 2012",
    "PowerShell Scripting",
    "Network Security",
    "Disaster Recovery",
    "DNS DHCP VPN",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Benha University",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}

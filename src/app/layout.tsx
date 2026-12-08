import type { Metadata } from "next";
import { Space_Grotesk, Orbitron } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";
import { DevCursor } from "@/components/DevCursor";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  category: "technology",
  classification: "Portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 2400, height: 1260, alt: "Abdullah Ibne Ali, Full-Stack Web Developer", type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  verification: {
    google: ["d0ada3c75e73245a", "googled0ada3c75e73245a", "googleb0a76c6221f585d1", "b0a76c6221f585d1"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: "Abdullah Ibne Ali (Abd Nimit) Portfolio",
      description: siteConfig.description,
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteConfig.url}/#profilepage`,
      url: siteConfig.url,
      name: siteConfig.name,
      mainEntity: { "@id": `${siteConfig.url}/#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#primaryimage`,
        url: `${siteConfig.url}/abdullah-ibne-ali-full-stack-web-developer.jpg`,
        contentUrl: `${siteConfig.url}/abdullah-ibne-ali-full-stack-web-developer.jpg`,
        width: 1024,
        height: 1024,
        caption: "Abdullah Ibne Ali, Full-Stack Web Developer",
      },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      alternateName: ["Abd Nimit", "Abdullah Ibne Ali"],
      url: siteConfig.url,
      image: `${siteConfig.url}/abdullah-ibne-ali-full-stack-web-developer.jpg`,
      jobTitle: "Full-Stack Web Developer",
      description: siteConfig.description,
      knowsAbout: [
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "JavaScript",
        "MongoDB",
        "Express",
        "Web Development",
        "Full-Stack Development",
      ],
      sameAs: [
        "https://www.linkedin.com/in/abdullah-ibne-ali",
        "https://github.com/abdnimit1203",
        "https://www.facebook.com/abd.nimit",
        "https://www.fiverr.com/abd_nimit",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${orbitron.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <DevCursor />
        {children}
      </body>
    </html>
  );
}

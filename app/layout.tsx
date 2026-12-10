import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "optional",
});

const GA_MEASUREMENT_ID = "G-5S01248LB4";

export const metadata: Metadata = {
  metadataBase: new URL("https://shirtsmeer.com"),
  title: {
    default: "ShirtsMeer | Men's Shirt & Pants Color Matching",
    template: "%s | ShirtsMeer",
  },
  description:
    "Master men's color combinations with expert shirt and pants styling guides. Explore verified contrast rules, color swatches, and shoe pairing charts.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shirtsmeer.com",
    siteName: "ShirtsMeer",
    title: "ShirtsMeer | Men's Shirt & Pants Color Matching",
    description:
      "Master men's color combinations with expert shirt and pants styling guides. Explore verified contrast rules, color swatches, and shoe pairing charts.",
    images: [
      {
        url: "https://shirtsmeer.com/navy-shirt-beige-chinos-editorial.webp",
        width: 1200,
        height: 630,
        alt: "ShirtsMeer | Men's Shirt & Pants Color Matching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShirtsMeer | Men's Shirt & Pants Color Matching",
    description:
      "Master men's color combinations with expert shirt and pants styling guides. Explore verified contrast rules, color swatches, and shoe pairing charts.",
    images: ["https://shirtsmeer.com/navy-shirt-beige-chinos-editorial.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "p:domain_verify": "9200f7458a6676b3402072b2ac1e9f0c",
    "impact-site-verification": "2feed3cf-bc9a-4b62-b955-6771410477fc",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google AdSense site verification and ad loader */}
        <Script
          id="google-adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5442747651786672"
          async
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <WebSiteJsonLd />
        <OrganizationJsonLd
          name="ShirtsMeer"
          url="https://shirtsmeer.com"
          logo="https://shirtsmeer.com/images/shirtsmeer-logo.webp"
          description="A technical, research-backed men's style and shirt-pants color coordination publication."
        />

        {/* Google Analytics (GA4) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* Microsoft Clarity Tracking */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yz8md5vyzk");
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col">
        <Header />
        <main id="main-content" className="flex-grow">
  {children}
</main>
        <Footer />
      </body>
    </html>
  );
}

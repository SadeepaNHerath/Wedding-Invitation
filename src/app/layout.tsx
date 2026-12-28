import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#DFD1B0",
  width: "device-width",
  initialScale: 1,
};

const siteBaseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: "තේනූකී & නිපුන (Thenuki & Nipuna) — Wedding Invitation",
  description:
    "වර්ෂ 2027 ක් වූ ජනවාරි මස 11 වන දින · පෝරුවේ චාරිත්‍ර පෙ.ව. 09.25 · අසලිය ගෝල්ඩන් කැසෙන්ඩ්‍රා හෝටලය, දම්බොක්ක, කුරුණෑගල.",
  openGraph: {
    title: "තේනූකී & නිපුන — Wedding Invitation",
    description:
      "Monday, 11 January 2027 · Poruwa Ceremony at 9:25 AM · Asliya Golden Cassandra Hotel, Dambokka, Kurunegala.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Montserrat:wght@400;500;600&family=Noto+Serif+Sinhala:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#CFC0A0] text-[#2F2417] selection:bg-[#A98A4A]/25 selection:text-[#2F2417]">
        {children}
      </body>
    </html>
  );
}

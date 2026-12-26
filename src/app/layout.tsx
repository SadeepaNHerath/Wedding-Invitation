import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F6F0E4",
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
  title: "Kavindi & Dineth — Ivory Nilame Kandyan Wedding Invitation",
  description:
    "Tap the pearl seal to open our Kandyan wedding invitation · Saturday, 14 August 2027 · Poruwa at 9:42 AM · Hotel Yapahuwa Paradise, Maho.",
  openGraph: {
    title: "Kavindi & Dineth — Kandyan Wedding Invitation",
    description:
      "Saturday, 14 August 2027 · Poruwa Ceremony at 9:42 AM · Hotel Yapahuwa Paradise, Maho.",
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
      <body className="antialiased bg-[#E8E0D1] text-[#463E36] selection:bg-[#A98A4A]/20 selection:text-[#463E36]">
        {children}
      </body>
    </html>
  );
}

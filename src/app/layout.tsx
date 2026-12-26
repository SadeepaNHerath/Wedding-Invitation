import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#4A0412",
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
  title: "Kavindi & Dineth — Mangala Perahera Wedding Invitation",
  description:
    "You are warmly invited to celebrate the wedding and Poruwa ceremony of Kavindi Bandara & Dineth Wijesinghe on Saturday, 14 August 2027 at Hotel Yapahuwa Paradise, Maho.",
  openGraph: {
    title: "Kavindi & Dineth — Wedding Invitation",
    description:
      "Tap to open our Mangala Perahera wedding invitation · Saturday, 14 August 2027 · Hotel Yapahuwa Paradise, Maho.",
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
          href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;500;600;700;800&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Marcellus&family=Noto+Serif+Sinhala:wght@400;500;600;700&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#2A0209] text-[#F6E7C8] selection:bg-[#E5C48E]/30 selection:text-[#F6E7C8]">
        {children}
      </body>
    </html>
  );
}

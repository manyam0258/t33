import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import PageCurtain from "@/components/layout/PageCurtain";

export const metadata: Metadata = {
  metadataBase: new URL('https://t33enterprises.com'),
  title: {
    default: 'T33 Enterprises LLP | Luxury Trade & Design Partners — Hyderabad',
    template: '%s | T33 Enterprises LLP'
  },
  description: "T33 Enterprises LLP — Hyderabad's premier high-end industrial trade and design partner. Specializing in luxury furniture, surfaces, lighting, and architectural materials.",
  keywords: ['luxury furniture Hyderabad', 'interior trade partner India', 'architectural materials Jubilee Hills', 'Italian furniture Hyderabad', 'T33 Enterprises'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://t33enterprises.com',
    siteName: 'T33 Enterprises LLP',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <PageCurtain />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

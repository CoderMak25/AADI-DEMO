import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { siteMetadata, getOrganizationJsonLd } from "@/lib/metadata";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={hankenGrotesk.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationJsonLd()),
          }}
        />
      </head>
      <body className="bg-surface text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
        <SmoothScroll />
        <Navbar />
        <main className="w-full pt-20 bg-surface">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

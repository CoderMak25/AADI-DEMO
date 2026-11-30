import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "denim garment manufacturing",
    "sustainable denim manufacturer",
    "circular denim",
    "recycled denim Panipat",
    "Recyclr",
    "Aadi Sustainability Solutions",
    "Digital Product Passport denim",
    "Jeanologia laser denim",
    "ZLD denim factory",
    "GRS certified denim",
  ],
  authors: [{ name: "AADI Sustainability Solutions" }],
  creator: "AADI Sustainability Solutions",
  publisher: "AADI Sustainability Solutions",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: `${SITE_CONFIG.name} ${SITE_CONFIG.subtitle}`,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/rapid-machine.jpg",
        width: 1200,
        height: 630,
        alt: "AADI Next-generation denim garment manufacturing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/rapid-machine.jpg"],
  },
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
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AADI Sustainability Solutions",
    alternateName: "AADI",
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Panipat",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Denim Garment Manufacturing",
      "Circular Textile Recycling",
      "Digital Product Passport (DPP)",
      "Zero Liquid Discharge (ZLD)",
      "Low-Impact Laser and Ozone Finishing",
    ],
  };
}

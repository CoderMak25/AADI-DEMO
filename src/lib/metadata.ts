import type { Metadata } from "next";
import { ATELIER_CONFIG } from "@/data/atelier";

export const siteMetadata: Metadata = {
  metadataBase: new URL(ATELIER_CONFIG.url),
  title: {
    default: ATELIER_CONFIG.title,
    template: `%s | ${ATELIER_CONFIG.brand}`,
  },
  description: ATELIER_CONFIG.description,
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
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: ATELIER_CONFIG.url,
    siteName: `${ATELIER_CONFIG.brand} — ${ATELIER_CONFIG.subtitle}`,
    title: ATELIER_CONFIG.title,
    description: ATELIER_CONFIG.description,
    images: [
      {
        url: "/images/hand-inspection.png",
        width: 1376,
        height: 768,
        alt: "AADI Next-generation denim garment manufacturing in Panipat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ATELIER_CONFIG.title,
    description: ATELIER_CONFIG.description,
    images: ["/images/hand-inspection.png"],
  },
};

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AADI Sustainability Solutions",
    alternateName: "AADI",
    url: ATELIER_CONFIG.url,
    description: ATELIER_CONFIG.description,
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

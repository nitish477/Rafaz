import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Properties for Sale in Dubai | Luxury Apartments, Villas & Penthouses | Rafaz Properties",
  description: "Explore premium properties for sale in Dubai. Luxury apartments, villas, penthouses, and townhouses in Dubai Marina, Downtown Dubai, Palm Jumeirah, and Business Bay.",
  keywords: [
    "properties for sale Dubai",
    "apartments for sale Dubai",
    "villas for sale Dubai",
    "penthouses Dubai",
    "luxury properties Dubai",
    "Dubai Marina properties",
    "Downtown Dubai apartments",
    "Palm Jumeirah villas",
    "Business Bay real estate",
    "property investment Dubai",
    "real estate Dubai",
    "luxury apartments Dubai",
  ],
  openGraph: {
    title: "Properties for Sale in Dubai | Luxury Apartments, Villas & Penthouses | Rafaz Properties",
    description: "Explore premium properties for sale in Dubai. Luxury apartments, villas, penthouses, and townhouses in Dubai Marina, Downtown Dubai, Palm Jumeirah, and Business Bay.",
    url: "https://rafazproperties.ae/buy",
    siteName: "Rafaz Properties",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Properties for Sale in Dubai - Rafaz Properties",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Properties for Sale in Dubai | Rafaz Properties",
    description: "Explore premium properties for sale in Dubai. Luxury apartments, villas, penthouses, and townhouses.",
    images: ["/images/logo.png"],
    creator: "@rafazproperties",
  },
  alternates: {
    canonical: "https://rafazproperties.ae/buy",
  },
};

export default function BuyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


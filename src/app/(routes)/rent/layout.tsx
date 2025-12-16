import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Properties for Rent in Dubai | Luxury Rental Apartments & Villas | Rafaz Properties",
  description: "Find your perfect rental property in Dubai. Luxury apartments, villas, and penthouses for rent in prime locations across Dubai.",
  keywords: [
    "properties for rent Dubai",
    "apartments for rent Dubai",
    "villas for rent Dubai",
    "rental properties Dubai",
    "luxury rentals Dubai",
    "Dubai Marina rentals",
    "Downtown Dubai apartments for rent",
    "Palm Jumeirah villas for rent",
    "Business Bay rentals",
    "furnished apartments Dubai",
    "unfurnished apartments Dubai",
  ],
  openGraph: {
    title: "Properties for Rent in Dubai | Luxury Rental Apartments & Villas | Rafaz Properties",
    description: "Find your perfect rental property in Dubai. Luxury apartments, villas, and penthouses for rent in prime locations across Dubai.",
    url: "https://rafazproperties.ae/rent",
    siteName: "Rafaz Properties",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Properties for Rent in Dubai - Rafaz Properties",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Properties for Rent in Dubai | Rafaz Properties",
    description: "Find your perfect rental property in Dubai. Luxury apartments, villas, and penthouses for rent.",
    images: ["/images/logo.png"],
    creator: "@rafazproperties",
  },
  alternates: {
    canonical: "https://rafazproperties.ae/rent",
  },
};

export default function RentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


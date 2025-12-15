import { Metadata } from "next";
import LandingPageContent from "@/src/view/landing/landing-page-content";

export const metadata: Metadata = {
  title: "Rafaz Properties - Your Trusted Real Estate Partner in Dubai",
  description: "Discover Dubai's finest luxury properties with Rafaz Properties. Premium apartments, villas, penthouses, and off-plan projects. Your trusted real estate partner in Dubai.",
  keywords: [
    "Dubai real estate",
    "luxury properties Dubai",
    "Rafaz Properties",
    "Dubai property investment",
    "trusted real estate Dubai"
  ],
};

export default function LandingPage() {
  return <LandingPageContent />;
}


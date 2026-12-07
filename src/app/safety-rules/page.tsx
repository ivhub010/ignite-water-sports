import type { Metadata } from "next";
import { SafetyRulesClient } from "./SafetyRulesClient";

export const metadata: Metadata = {
  title: "Safety rules | IGNITE Water Sports",
  description: "Read the IGNITE Water Sports safety rules before your session at RIVA Beach Club.",
  openGraph: {
    title: "Safety rules | IGNITE Water Sports",
    description: "Read the IGNITE Water Sports safety rules before your session at RIVA Beach Club.",
    type: "website",
    siteName: "IGNITE Water Sports",
    images: [{ url: "https://ignitewatersports.com/wp-content/uploads/2024/12/IGNITE_SocialIcon_WhiteWLogo_WaterSports.png", alt: "IGNITE Water Sports" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safety rules | IGNITE Water Sports",
    description: "Read the IGNITE Water Sports safety rules before your session at RIVA Beach Club.",
    images: ["https://ignitewatersports.com/wp-content/uploads/2024/12/IGNITE_SocialIcon_WhiteWLogo_WaterSports.png"],
  },
};

export default function Page() {
  return <SafetyRulesClient />;
}

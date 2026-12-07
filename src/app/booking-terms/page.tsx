import type { Metadata } from "next";
import { BookingTermsClient } from "./BookingTermsClient";

export const metadata: Metadata = {
  title: "Booking terms | IGNITE Water Sports",
  description: "Read the IGNITE Water Sports booking terms, including payment, cancellations and rescheduling.",
  openGraph: {
    title: "Booking terms | IGNITE Water Sports",
    description: "Read the IGNITE Water Sports booking terms, including payment, cancellations and rescheduling.",
    type: "website",
    siteName: "IGNITE Water Sports",
    images: [{ url: "https://ignitewatersports.com/wp-content/uploads/2024/12/IGNITE_SocialIcon_WhiteWLogo_WaterSports.png", alt: "IGNITE Water Sports" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Booking terms | IGNITE Water Sports",
    description: "Read the IGNITE Water Sports booking terms, including payment, cancellations and rescheduling.",
    images: ["https://ignitewatersports.com/wp-content/uploads/2024/12/IGNITE_SocialIcon_WhiteWLogo_WaterSports.png"],
  },
};

export default function Page() {
  return <BookingTermsClient />;
}

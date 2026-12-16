import NewYearNewYouClient from './NewYearNewYouClient';

export const metadata = {
  title: 'New Year New You | IGNITE Dubai',
  description:
    'Start 2027 with IGNITE at RIVA Beach Club, Palm Jumeirah, on Saturday, 16 January. Enjoy beach yoga, ice plunges, boot camp and SUP or kayak rental for AED 99.',
  alternates: {
    canonical: 'https://ignitewatersports.com/our-events/new-year-new-you/',
  },
  openGraph: {
    title: 'New Year New You | IGNITE Dubai',
    description:
      'Make your resolutions happen. Join our IGNITE community session at RIVA Beach Club on 16 January 2027.',
    images: [
      'https://ignitewatersports.com/wp-content/uploads/2026/12/AED-99-New-Year-New-You.jpg',
    ],
  },
};

export default function NewYearNewYouPage() {
  return <NewYearNewYouClient />;
}

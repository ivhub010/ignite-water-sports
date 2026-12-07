"use client";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export function BookingTermsClient() {
  return (
    <>
      <SiteHeader />
      <main className="policy-page">
        <section className="policy-hero">
          <div className="policy-container">
            <h1>Booking terms</h1>
          </div>
        </section>
        <article className="policy-container policy-content">
          <section>
            <h2>Prices and payment</h2>
            <ul>
              <li>All prices are in AED.</li>
              <li>Your booking is confirmed once payment is complete.</li>
            </ul>
          </section>
          <section>
            <h2>Waiver</h2>
            <ul>
              <li>Everyone must complete the IGNITE waiver before their session. A parent or guardian completes it for children.</li>
            </ul>
          </section>
          <section>
            <h2>Cancel or reschedule</h2>
            <ul>
              <li>Cancel or reschedule at least 2 hours before your session and you receive a credit for the full amount.</li>
              <li>Credits can be used on any IGNITE Water Sports booking.</li>
            </ul>
          </section>
          <section>
            <h2>Weather and safety</h2>
            <ul>
              <li>If we cancel or change your session because of wind, weather or sea conditions, you can reschedule for free.</li>
            </ul>
          </section>
          <section>
            <h2>Arriving late</h2>
            <ul>
              <li>We hold your slot for 30 minutes if you tell us you are running late and we can accommodate it.</li>
              <li>Your session still ends at the booked time.</li>
            </ul>
          </section>
          <section>
            <h2>Vouchers and packages</h2>
            <ul>
              <li>Vouchers and packages are valid for 3 to 6 months from purchase. The expiry date is shown on your voucher or package.</li>
            </ul>
          </section>
          <section>
            <h2>Photos and video</h2>
            <ul>
              <li>We may take photos and video during sessions and use them to promote IGNITE. Tell our team if you prefer not to appear.</li>
            </ul>
          </section>
          <section>
            <h2>Partner bookings</h2>
            <ul>
              <li>ClassPass and ADV+ bookings follow the terms of those providers.</li>
            </ul>
          </section>
        </article>
        <style jsx>{`
          .policy-page { color: #222e34; background: #fff; }
          .policy-hero { background: #222e34; color: #fff; padding: 64px 0; }
          .policy-container { max-width: 1100px; margin: 0 auto; padding: 0 40px; box-sizing: border-box; }
          h1 { font-size: 40px; line-height: 1.15; margin: 0; color: #fff; font-weight: 700; }
          .policy-hero p { margin: 12px 0 0; color: rgba(255,255,255,.8); }
          .policy-content { padding-top: 48px; padding-bottom: 64px; font-size: 16px; line-height: 1.7; }
          .policy-content section { margin-bottom: 28px; }
          h2 { font-size: 22px; margin: 0 0 8px; color: #222e34; font-weight: 700; }
          ol, ul { padding-left: 24px; margin: 0 0 20px; }
          ol { list-style: decimal; } ul { list-style: disc; }
          li { margin-bottom: 8px; }
          li::marker { color: #0b6e8a; font-weight: 600; }
          @media (max-width: 767px) {
            .policy-container { padding-left: 20px; padding-right: 20px; }
            .policy-hero { padding: 36px 0; }
            h1 { font-size: 30px; }
            h2 { font-size: 20px; }
            .policy-content { padding-top: 28px; padding-bottom: 40px; font-size: 15px; }
          }
        `}</style>
      </main>
      <SiteFooter />
    </>
  );
}

export default BookingTermsClient;

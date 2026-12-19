"use client";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export function SafetyRulesClient() {
  return (
    <>
      <SiteHeader />
      <main className="policy-page">
        <section className="policy-hero">
          <div className="policy-container">
            <h1>Safety rules</h1>
            <p>Your safety comes first. Please read these before your session.</p>
          </div>
        </section>
        <article className="policy-container policy-content">
          <ol>
            <li>Life vests are provided and must be worn on the water.</li>
            <li>Listen to your instructor and the lifeguards, and follow their instructions at all times.</li>
            <li>Stay inside the marked area.</li>
            <li>Some activities have minimum ages and heights. For example, the water park is for ages 6+ and over 110 cm.</li>
            <li>Children must be supervised by a parent or guardian, who completes the waiver for them.</li>
            <li>No alcohol or drugs before or during your session.</li>
            <li>Tell us about any medical condition, injury or pregnancy before you go on the water.</li>
            <li>Weather and sea conditions can change or stop a session. Our team makes that call.</li>
            <li>Look after the equipment, and tell staff straight away about any problem or incident.</li>
          </ol>
          <p>Questions? Ask any member of the team at IGNITE Water Sports.</p>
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

export default SafetyRulesClient;

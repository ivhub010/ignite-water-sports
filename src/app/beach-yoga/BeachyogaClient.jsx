'use client';

import { useState } from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import "dirham/css";
import { DirhamIcon } from "dirham/react";

const BOOKING_URL = 'https://book.ignitewatersports.com/?type=classes&section=1';

const benefits = [
  {
    icon: '🌊',
    title: 'Tranquil Waters',
    description:
      'Palm Jumeirah is a unique location in Dubai where the serene waters are calm and flat. Enjoy a peaceful paddle boarding experience away from the turbulence of motorized watercraft.',
  },
  {
    icon: '🏙️',
    title: 'Unobstructed Views',
    description:
      'Immerse yourself in breathtaking views of Palm Jumeirah, Dubai’s skyline, clear blue skies and beautiful waters while enjoying your paddle.',
  },
  {
    icon: '🛟',
    title: 'Safety & Peace of Mind',
    description:
      'Calm waters make it easier to focus on your technique and enjoy the experience, whether you are learning for the first time or improving your skills.',
  },
  {
    icon: '✨',
    title: 'A Truly Unique Experience',
    description:
      'The calm and serene environment makes IGNITE Water Sports an ideal setting for beginners and experienced paddlers looking to enjoy Palm Jumeirah.',
  },
];

// value: (
//       <span className="price-value">
//         From <DirhamIcon size="1em" /> 50
//       </span>
//     )



const sessionDetails = [
  { icon: 'calendar', label: 'Day', value: 'Saturday mornings' },
  { icon: 'clock', label: 'Time', value: 'Changes with the season. See the booking page for the current time' },
  { icon: 'clock', label: 'Duration', value: '1 hour' },
  { icon: 'tag', label: 'Price', value: <><DirhamIcon size="1em" /> 60 per class</> },
  { icon: 'yoga', label: 'Level', value: 'All levels, from first-timers to seasoned yogis' },
  { icon: 'instructor', label: 'Instructor', value: 'Certified yoga instructor' },
  { icon: 'pin', label: 'Location', value: 'RIVA Beach Club, Palm Jumeirah' },
];

const included = [
  'A guided class on the sand, led by a certified instructor',
  'Fresh ocean air and sunrise views over the horizon',
  'Support for first-timers and seasoned practitioners alike',
  'A calm, energising start to your weekend',
];

const goodToKnow = [
  { icon: 'shirt', text: 'Wear comfortable clothing you can stretch in' },
  { icon: 'bottle', text: 'Bring a water bottle' },
  { icon: 'clock', text: 'Arrive 10 minutes before your class' },
  { icon: 'car', text: 'Free parking available at RIVA Beach Club' },
];

const campPackages = [
  {
    title: 'Single class',
    description: 'An hour of yoga with a view of the Palm',
    price: 60,
  },
  {
    title: 'Yoga and paddle',
    description: 'An hour of yoga and a SUP or single-seater kayak rental',
    price: 100,
    saving: 35,
  },
  {
    title: 'Yoga, plunge and coffee',
    description: 'Yoga, an ice plunge, a SUP or single-seater kayak rental and a coffee voucher',
    price: 150,
    saving: 15,
  },
  {
    title: 'Weekend wellness pack',
    description: 'Yoga, an ice plunge, a SUP or single-seat kayak and a coffee voucher',
    price: 200,
    saving: 40,
  },
  {
    title: '4 pack yoga and coffee',
    description: '4 yoga sessions to use on different days or share with friends, plus 4 coffee vouchers',
    price: 250,
    saving: 90,
  },
];

const whyIgnite = [
  {
    icon: 'wave',
    title: 'Calm, motor-free waters',
    text: 'Jet skis and motorised boats are prohibited on the Palm. You paddle in complete peace.',
  },
  {
    icon: 'eye',
    title: 'Unobstructed views',
    text: 'Burj Al Arab, the Dubai skyline, and the Palm itself, all visible from the water.',
  },
  {
    icon: 'shield',
    title: 'Safety first',
    text: 'All instructors are lifeguard and first aid trained. Dubai Maritime Authority licensed.',
  },
  {
    icon: 'star',
    title: "Dubai's #1 water sports operator",
    text: '★★★★★  4.9 on Google\n141 reviews, over 21,000 guests welcomed since 2010.',
  },
];

const faqs = [
  {
    question: 'Do I need yoga experience?',
    answer: 'No. Our beach yoga classes suit all levels, from first-timers to seasoned practitioners. Our certified instructor supports everyone in the class.',
  },
  {
    question: 'When are the classes?',
    answer: `Classes run on Saturday mornings. Class times change with the season, so please check the <b><a href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">booking page</a></b> for the current time.`,
  },
  {
    question: 'What are the class prices and packages?',
    answer: 'A single class is AED 60 and lasts an hour. Yoga and paddle is AED 100 and includes a SUP or single-seater kayak rental. Yoga, plunge and coffee is AED 150 and includes yoga, an ice plunge, a SUP or single-seater kayak rental and a coffee voucher. The weekend wellness pack is AED 200 and includes yoga, an ice plunge, a SUP or single-seat kayak and a coffee voucher. The 4 pack yoga and coffee is AED 250 and includes 4 yoga sessions and 4 coffee vouchers.',
  },
  {
    question: 'What should I bring?',
    answer: 'Wear comfortable clothing you can stretch in and bring a water bottle.',
  },
  {
    question: 'Is parking available?',
    answer: `<p>Yes. Free parking is available at RIVA Beach Club on Palm Jumeirah.</p>
      <p>Please park in Building 7 first, then try Building 8 if needed. If Building 8 is full, you will need to do a short loop to return to RIVA. Please make sure you have tried Building 7 first before doing so.</p>
      <p><b>Building 7:</b> After passing Palma Residences, take a sharp right down the ramp to access the basement parking.</p>
      <p><b>Building 8:</b> After passing the RIVA signage, continue to the next building (Building 8), then turn right down the ramp to access the basement parking.</p>
      <p><b><a href="https://maps.app.goo.gl/36hc7S4XwKSMNZcb6" target="_blank" rel="noopener noreferrer">Directions to RIVA</a></b></p>`,
  },
];

function LineIcon({ name }) {
  const common = {
    width: 80,
    height: 40,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#54c8e8',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'yoga':
      return <svg {...common}><circle cx="12" cy="4" r="2"/><path d="M12 7v6m-5-3 5 3 5-3M8 20l4-7 4 7M4 17l4 3m12-3-4 3"/></svg>;
    case 'instructor':
      return <svg {...common}><circle cx="12" cy="6" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2M17 12l3-2"/></svg>;
    case 'bottle':
      return <svg {...common}><path d="M9 3h6v4l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10l2-3V3ZM9 12h8M9 17h8"/></svg>;

    case 'clock':
      return <svg {...common}>
        <circle cx="12" cy="12" r="8"/>
        <path d="M12 8v4l3 2"/>
      </svg>;

    case 'tag':
      return <svg {...common}>
        <path d="M4 7V4h3l11 11-4 4L3 8l1-1Z"/>
        <circle cx="6.5" cy="6.5" r="1"/>
      </svg>;

    case 'users':
      return <svg {...common}>
        <circle cx="9" cy="8" r="3"/>
        <path d="M3.5 18c.7-3 2.5-5 5.5-5s4.8 2 5.5 5"/>
        <circle cx="17" cy="9" r="2.2"/>
        <path d="M15.5 13.5c2.8-.3 4.6 1.2 5 4"/>
      </svg>;

    case 'waves':
      return <svg {...common}>
        <path d="M3 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2"/>
        <path d="M6 10c1.2 0 1.6-2 3-2s1.8 2 3.2 2 1.8-2 3.2-2 1.8 2 3.2 2"/>
      </svg>;

    case 'pin':
      return <svg {...common}>
        <path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z"/>
        <circle cx="12" cy="10" r="2"/>
      </svg>;

    case 'trend':
      return <svg {...common}>
        <path d="M4 17l5-5 3 3 7-8"/>
        <path d="M14 7h5v5"/>
      </svg>;

    case 'wave':
      return <svg {...common}>
        <path d="M3 14c2.2 0 2.2-6 4.4-6s2.2 9 4.4 9 2.2-12 4.4-12 2.2 7 4.8 7"/>
      </svg>;

    case 'eye':
      return <svg {...common}>
        <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"/>
        <circle cx="12" cy="12" r="2.5"/>
      </svg>;

    case 'shield':
      return <svg {...common}>
        <path d="M12 3l7 3v5c0 4.5-2.8 7.9-7 10-4.2-2.1-7-5.5-7-10V6l7-3Z"/>
      </svg>;

    case 'star':
      return <svg {...common}>
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>
      </svg>;

    case 'shirt':
      return <svg {...common}>
        <path d="M8 5 5 7l-2 4 3 1v7h12v-7l3-1-2-4-3-2c-.5 1.7-2 2.5-4 2.5S8.5 6.7 8 5Z"/>
      </svg>;

    case 'sun':
      return <svg {...common}>
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
      </svg>;

    case 'car':
      return <svg {...common}>
        <path d="M4 16V9l2-4h10l3 4v7"/>
        <path d="M4 11h15M7 16v2M17 16v2"/>
        <circle cx="7" cy="14" r="1"/>
        <circle cx="16" cy="14" r="1"/>
      </svg>;

    // NEW ICONS FOR KIDS CAMP

    case 'calendar':
      return <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M7 3v4M17 3v4M3 10h18"/>
        <path d="m9 16 2 2 4-4"/>
      </svg>;

    case 'heart':
      return <svg {...common}>
        <path d="M20.8 8.6c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a5 5 0 0 1 8.8-3.1 5 5 0 0 1 8.8 3.1Z"/>
        <path d="M7 11h3l2-3 2 6 2-3h2"/>
      </svg>;

    case 'kayak':
      return <svg {...common}>
        <path d="M12 2c3 3 4 6 4 10s-1 7-4 10c-3-3-4-6-4-10s1-7 4-10Z"/>
        <path d="M4 20 20 4"/>
        <path d="M3 17l4 4M17 3l4 4"/>
        <circle cx="12" cy="12" r="1.5"/>
      </svg>;

    case 'droplet':
      return <svg {...common}>
        <path d="M12 3C9 7 6 10.5 6 14a6 6 0 0 0 12 0c0-3.5-3-7-6-11Z"/>
      </svg>;

    case 'ball':
      return <svg {...common}>
        <circle cx="12" cy="12" r="9"/>
        <path d="m12 7 4 3-1.5 4.5h-5L8 10l4-3Z"/>
        <path d="M12 3v4M4 8l4 2M5 18l4.5-3.5M19 18l-4.5-3.5M20 8l-4 2"/>
      </svg>;

    case 'run':
      return <svg {...common}>
        <circle cx="15" cy="4" r="2"/>
        <path d="m12 8-3 4 4 2 2 5"/>
        <path d="m12 8 4 2 3 1"/>
        <path d="m9 12-4 3"/>
        <path d="m13 14-4 6"/>
      </svg>;

    case 'flag':
      return <svg {...common}>
        <path d="M5 22V3"/>
        <path d="M5 4c4-3 7 3 14 0v11c-7 3-10-3-14 0"/>
      </svg>;

    case 'mail':
      return <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <path d="m3 7 9 7 9-7"/>
      </svg>;

    default:
      return null;
  }
}


export function BeachyogaClient() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <SiteHeader />

      <main className="sup-page">
        {/* HERO */}
        <div
          className="elementor-element elementor-element-feea95c sup e-flex e-con-boxed e-con e-parent"
          data-id="feea95c"
          data-element_type="container"
          data-e-type="container"
          data-settings='{"background_background":"classic"}'
        >
          <div className="e-con-inner">
            <div
              className="elementor-element elementor-element-3297bee sis-heading-animation sis-animation-heading-none elementor-widget elementor-widget-heading"
              data-id="3297bee"
              data-element_type="widget"
              data-e-type="widget"
              data-widget_type="heading.default"
            >
              <h1 className="elementor-heading-title elementor-size-default">
                Beach yoga on Palm Jumeirah
              </h1>
            </div>
          </div>
        </div>

        {/* SUP INTRO / BOOKING */}
        <section className="sup-booking-intro">
          <div className="sup-container">
            <div className="sup-booking-content">
              {/* <h2>SUP rental on Palm Jumeirah</h2> */}

              <p>
                Breathe, stretch and connect on our sandy beach every Saturday morning, led by a certified yoga instructor, with the sun rising over the horizon.
              </p>

              <div className="sup-booking-actions">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sup-booking-btn"
                >
                  Book now
                </a>

                <span className="sup-booking-price">
                   <DirhamIcon/> 60 per class. All levels welcome
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SESSION INFORMATION */}
        <section className="details-section">
          <div className="sup-container details-layout">
            <div className="details-column">
                <div className="info-panel">
                  <h2 className="panel-title">Class details</h2>
                  <div className="session-list">
                    {sessionDetails.map((item) => (
                      <div className="session-row" key={item.label}>
                        <span className="detail-icon"><LineIcon name={item.icon} /></span>
                        <span className="detail-label">{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="info-panel">
                  <h2 className="panel-title">What to expect</h2>
                  <div className="included-list">
                    {included.map((item) => (
                      <div className="included-row" key={item}>
                        <span className="check">✓</span><span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            <div className="details-column">
                <div className="info-panel camp-next-panel">
                  <h2 className="panel-title">Classes and packages</h2>

                  <div className="camp-package-list">
                    {campPackages.map((pkg) => (
                      <div className="camp-package" key={pkg.title}>
                        <div className="camp-package-content">

                          <div className="camp-package-heading">
                            <strong className="camp-package-title">
                              {pkg.title}
                            </strong>

                            {pkg.saving > 0 && (
                              <span className="camp-saving">
                                Save AED {pkg.saving}
                              </span>
                            )}
                          </div>

                          <p>{pkg.description}</p>

                        </div>

                        <strong className="camp-package-price">
                          <DirhamIcon size="1em" /> {pkg.price}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="camp-message-btn"
                  >
                    Book your class
                  </a>

                  <p className="camp-booking-note">
                    Check the booking page for current class times
                  </p>
                </div>
                <div className="info-panel">
                  <h2 className="panel-title">Good to know</h2>
                  <div className="good-list">
                    {goodToKnow.map((item) => (
                      <div className="good-row" key={item.text}>
                        <span className="detail-icon"><LineIcon name={item.icon} /></span><span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
            </div>
          </div>

          <div className="sup-container booking-strip">
            <div>
              <strong>From <DirhamIcon size="1em" /> 60</strong>
              <span>Class times change with the season, see current times when booking</span>
            </div>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book your class
            </a>
          </div>
        </section>

        {/* VIDEO */}
        <section className="video-section">
          <div className="video-container">
            <div className="video-content">
              <span className="video-label">Watch</span>

              <h2>See IGNITE in action</h2>

              <p className="video-description">
                Real people, real adventures, right on Palm Jumeirah.
              </p>

              <div className="video-features">
                <div className="video-feature">
                  <LineIcon name="sun" />
                  <span>Saturday mornings on the beach</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="pin" />
                  <span>RIVA Beach Club, Palm Jumeirah</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="yoga" />
                  <span>All levels welcome</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="instructor" />
                  <span>Led by a certified yoga instructor</span>
                </div>
              </div>
            </div>

            <div className="video-media">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/HgC76aB4W_s?rel=0"
                  title="IGNITE Water Sports - Beach Yoga"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

                
        {/* FAQ */}
        <section className="sup-faq-section">
          <div className="sup-container faq-container">
            <h2 className="faq-title">
              Frequently asked questions
            </h2>

            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    className={`faq-item ${isOpen ? 'active' : ''}`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>

                      <span className="faq-toggle">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <div className="faq-answer">
                      <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* YOU MIGHT ALSO LIKE */}
        <section className="related-section">
          <div className="sup-container">
            <h2 className="related-title">You might also like</h2>

            <div className="related-grid">
              <article className="related-card">
                <div className="related-image-placeholder">
                  <img
                      src="https://ignitewatersports.com/wp-content/uploads/elementor/thumbs/SUP1-e1719384554118-qq7t4qbwrnvy1q5czbe5oml148jwh0elkzjiocgv0w.png"
                      alt="Stand up paddle board rental at RIVA Beach Club, Palm Jumeirah"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  <span className="related-badge">SUP</span>
                </div>

                <div className="related-card-content">

                  <h3>SUP rental</h3>

                  <p className="related-price">
                    From <DirhamIcon size="1em" /> 50
                  </p>

                  <a
                    href="https://book.ignitewatersports.com/?type=rentals&section=1"
                    className="related-btn"
                    target='_blank'
                  >
                    Book now
                  </a>
                </div>
              </article>

              <article className="related-card">
                <div className="related-image-placeholder">
                  <img
                      src="https://ignitewatersports.com/wp-content/uploads/2024/02/IWS-New-Website-Image-2-1.png"
                      alt="Kayak rental at RIVA Beach Club, Palm Jumeirah"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  <span className="related-badge">Kayak</span>
                </div>

                <div className="related-card-content">

                  <h3>Kayak rental</h3>

                  <p className="related-price">
                    From <DirhamIcon size="1em" /> 45
                  </p>

                  <a
                    href="https://book.ignitewatersports.com/?type=rentals&section=2"
                    className="related-btn"
                    target='_blank'
                  >
                    Book now
                  </a>
                </div>
              </article>

              <article className="related-card">
                <div className="related-image-placeholder">
                  <img
                      src="https://ignitewatersports.com/wp-content/uploads/2025/10/R5CC1400-scaled.jpg"
                      alt="Learn to fly on water"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <span className="related-badge">eFoil</span>
                </div>

                <div className="related-card-content">

                  <h3>eFoil rental</h3>

                  <p className="related-price">
                    From <DirhamIcon size="1em" /> 300
                  </p>

                  <a
                    href="https://book.ignitewatersports.com/?type=rentals&section=3"
                    className="related-btn"
                    target='_blank'
                  >
                    Book now
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <style jsx>{`
          .sup-page {
            --blue: #54c8e8;
            --blue-dark: #22a9d0;
            --navy: #071d2a;
            --text: #182b36;
            --muted: #647681;
            --light: #f5fafc;
            --orange: #ff9017;
            color: var(--text);
            background: #fff;
            overflow: hidden;
          }

          .sup{
            display: flex !important;
            min-height: 420px !important;
            background-image:linear-gradient(rgba(0, 0, 0, 0.2),rgba(0, 0, 0, 0.5)), url("/watersports/Beach-Yoga-1500-x-420.png") !important;
            background-position: center;

            .e-con-inner{
              align-content: center !important;

              h1{
                font-size: 40px;
                color: #fff;
                text-align: center;
              }
            }
          }

          .sup-container {
            width: min(1180px, calc(100% - 40px));
            margin: 0 auto;
          }

          .sup-section {
            padding: 100px 0;
          }

          .sup-light {
            background: var(--light);
          }

          h2 {
            margin: 0 0 25px;
            color: var(--navy);
            font-size: clamp(38px, 4.5vw, 58px);
            line-height: 1.08;
            letter-spacing: -2px;
          }

          h2 span {
            color: var(--blue);
          }

          h3 {
            color: var(--navy);
          }

          p {
            color: var(--muted);
            line-height: 1.8;
          }

          .lead {
            color: #334b58;
            font-size: 19px;
          }
          
          .sup-booking-intro {
            background: #1d343d;
            padding: 85px 0 90px;
          }

          .sup-booking-content {
            max-width: 1000px;
          }

          .sup-booking-content h2 {
            margin: 0 0 30px;
            max-width: 850px;
            color: #fff;
            font-size: 40px;
            font-weight: 700;
            line-height: 1.05;
            letter-spacing: -2px;
          }

          .sup-booking-content p {
            max-width: 980px;
            margin: 0;
            color: rgba(255, 255, 255, 0.72);
            font-size: 21px;
            line-height: 1.8;
          }

          .sup-booking-actions {
            display: flex;
            align-items: center;
            gap: 30px;
            margin-top: 55px;
          }

          .sup-booking-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;

            padding: 20px 45px;

            border-radius: 18px;
            background: #ff8a12;

            color: #fff;
            font-size: 20px;
            font-weight: 700;
            text-decoration: none;

            transition:
              transform 0.25s ease,
              background 0.25s ease;
          }

          .sup-booking-btn:hover {
            background: #f47c00;
            transform: translateY(-3px);
          }

          .sup-booking-price {
            color: rgba(255, 255, 255, 0.62);
            font-size: 20px;
            font-weight: 600;
          }

          .section-label {
            display: inline-block;
            margin-bottom: 20px;
            color: var(--blue);
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 2.5px;
          }

          .section-heading {
            max-width: 750px;
            margin: 0 auto 60px;
            text-align: center;
          }

          .section-heading p {
            max-width: 600px;
            margin: 0 auto;
          }

          .intro-grid {
            display: grid;
            grid-template-columns: 1fr;
          }

          .sup-btn {
            min-height: 54px;
            padding: 0 27px;
            border-radius: 8px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            transition: 0.25s ease;
          }

          .sup-btn:hover {
            transform: translateY(-3px);
          }

          .sup-btn-primary {
            color: #041820;
            background: var(--blue);
          }

          .sup-btn-primary:hover {
            background: #fff;
          }

          /* BENEFITS */
          .sup-dark {
            background: var(--navy);
          }

          .light-heading h2 {
            color: #fff;
          }

          .light-heading p {
            color: rgba(255, 255, 255, 0.6);
          }

          .benefits-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
          }

          .benefit-card {
            position: relative;
            padding: 35px 28px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 15px;
            transition: 0.3s ease;
          }

          .benefit-card:hover {
            border-color: var(--blue);
            transform: translateY(-5px);
          }

          .benefit-number {
            position: absolute;
            right: 20px;
            top: 15px;
            color: rgba(255, 255, 255, 0.12);
            font-size: 28px;
            font-weight: 900;
          }

          .benefit-icon {
            margin-bottom: 25px;
            font-size: 38px;
          }

          .benefit-card h3 {
            color: #fff;
            font-size: 20px;
          }

          .benefit-card p {
            color: rgba(255, 255, 255, 0.55);
            font-size: 14px;
          }

          .center-action {
            margin-top: 45px;
            text-align: center;
          }

          /* DETAILS */
          .details-section {
            padding: 70px 0 60px;
            background: #fff;
          }

          .details-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 34px;
            align-items: start;
          }

          .details-column {
            display: grid;
            gap: 28px;
          }

          .info-panel {
            padding: 30px;
            border-radius: 22px;
            background: #f7f8f9;
          }

          .panel-title {
            margin: 0 0 20px;
            color: #71787c;
            font-size: 20px;
            line-height: 1.2;
            letter-spacing: 1.6px;
          }

          .session-row {
            display: grid;
            grid-template-columns: 22px minmax(75px, 0.85fr) minmax(0, 1fr);
            gap: 12px;
            align-items: start;
            padding: 13px 0;
            border-bottom: 1px solid #e5e8ea;
          }

          .session-row:last-child,
          .included-row:last-child,
          .good-row:last-child {
            border-bottom: 0;
          }

          .detail-icon {
            display: inline-flex;
            color: var(--blue);
          }

          .detail-label {
            color: #7a8084;
          }

          .session-row strong {
            color: #30373b;
            line-height: 1.35;
          }

          .included-row,
          .good-row {
            display: flex;
            gap: 14px;
            align-items: flex-start;
            padding: 13px 0;
            border-bottom: 1px solid #e5e8ea;
            color: #444b50;
            line-height: 1.45;
          }

          .check {
            color: var(--blue);
            font-size: 21px;
            font-weight: 800;
            line-height: 1;
          }

          .why-list {
            display: grid;
            gap: 14px;
          }

          .why-card {
            display: grid;
            grid-template-columns: 40px 1fr;
            gap: 14px;
            padding: 20px;
            border-radius: 15px;
            background: #fff;
          }

          .why-icon {
            display: inline-flex;
            color: var(--orange);
          }

          .why-card h3 {
            margin: 0 0 5px;
            font-size: 17px;
          }

          .why-card p {
            margin: 0;
            font-size: 14px;
            line-height: 1.55;
          }

          .stars {
            color: #f8b400;
            letter-spacing: 1px;
          }

          .google-word {
            font-weight: 700;
          }

          .booking-strip {
            margin-top: 36px;
            padding: 36px 60px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 30px;
            background: #1e2d34;
          }

          .booking-strip > div {
            display: flex;
            flex-direction: column;
          }

          .booking-strip strong {
            color: #fff;
            font-size: 34px;
            line-height: 1.1;
          }

          .booking-strip span {
            margin-top: 8px;
            color: rgba(255, 255, 255, 0.55);
            font-size: 15px;
          }

          .booking-strip a {
            min-width: 310px;
            padding: 20px 32px;
            border-radius: 12px;
            background: var(--orange);
            color: #fff;
            text-align: center;
            text-decoration: none;
            font-size: 19px;
            font-weight: 800;
            transition: 0.2s ease;
          }

          .booking-strip a:hover {
            transform: translateY(-2px);
            filter: brightness(1.04);
          }

                    
          /* VIDEO SECTION */
          .video-section {
            padding: 80px 0;
            background: #fff;
          }

          .video-container {
            width: min(1180px, calc(100% - 40px));
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 65px;
          }

          /* LEFT CONTENT */
          .video-content {
            max-width: 520px;
          }

          .video-label {
            display: block;
            margin-bottom: 12px;
            color: #54c8e8;
            font-size: 14px;
            font-weight: 700;
          }

          .video-content h2 {
            margin: 0 0 16px;
            color: #182b36;
            font-size: 32px;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: -0.7px;
          }

          .video-description {
            margin: 0 0 28px;
            color: #8a9297;
            font-size: 16px;
            line-height: 1.7;
          }

          /* FEATURES */
          .video-features {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .video-feature {
            display: flex;
            align-items: center;
            gap: 14px;
            font-size: 16px;
            line-height: 1.5;
          }

          .video-feature svg {
            width: 20px;
            height: 20px;
            flex-shrink: 0;
            color: #54c8e8 !important;
          }

          /* RIGHT VIDEO */
          .video-media {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-width: 0;
          }

          .video-wrapper {
            position: relative;
            width: 100%;
            max-width: 300px;
            aspect-ratio: 17 / 30;
            border-radius: 18px;
            overflow: hidden;
            background: #1e2d34;
          }

          .video-wrapper iframe {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            border: 0;
          }

          /* TABLET */
          @media (max-width: 991px) {
            .video-container {
              gap: 35px;
            }

            .video-content h2 {
              font-size: 28px;
            }

            .video-feature {
              font-size: 14px;
            }
          }

          /* MOBILE */
          @media (max-width: 767px) {
            .video-section {
              padding: 55px 0;
            }

            .video-container {
              width: calc(100% - 30px);
              grid-template-columns: 1fr;
              gap: 30px;
            }

            .video-content {
              max-width: 100%;
            }

            .video-content h2 {
              font-size: 28px;
            }

            .video-description {
              font-size: 14px;
              margin-bottom: 24px;
            }

            .video-features {
              gap: 14px;
            }

            .video-feature {
              font-size: 14px;
            }

            .video-wrapper {
              max-width: 100%;
              border-radius: 14px;
            }
          }


                    
          /* FAQ SECTION */
          .sup-faq-section {
            padding: 75px 0 85px;
            background: #f7f8f9;
          }

          .faq-container {
            max-width: 1180px;
          }

          .faq-title {
            margin: 0 0 35px;
            color: #202d33;
            font-size: 36px;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: -1px;
            text-align: left;
          }

          /* FAQ LIST */
          .faq-list {
            display: flex;
            flex-direction: column;
            gap: 12px;
            border: 0;
          }

          /* FAQ CARD */
          .faq-item {
            background: #fff;
            border: 0;
            border-radius: 18px;
            overflow: hidden;
            transition: box-shadow 0.3s ease;
          }

          /* QUESTION */
          .faq-question {
            width: 100%;
            min-height: 80px;
            padding: 15px 35px;

            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;

            border: none;
            background: transparent;

            color: #202d33;
            font-size: 20px;
            font-weight: 700;
            line-height: 1.4;
            text-align: left;
            text-transform: none;

            cursor: pointer;
          }

          /* PLUS / MINUS ICON */
          .faq-toggle {
            width: 46px;
            height: 46px;
            flex: 0 0 46px;

            display: flex;
            align-items: center;
            justify-content: center;

            border-radius: 50%;
            background: #f0f0f0;
            color: #a0a0a0;

            font-size: 28px;
            font-weight: 400;
            line-height: 1;

            transition:
              background 0.25s ease,
              color 0.25s ease;
          }

          /* ACTIVE ICON */
          .faq-item.active .faq-toggle {
            background: #54c8e8;
            color: #fff;
          }

          /* ANSWER */
          .faq-answer {
            display: grid;
            grid-template-rows: 0fr;
            overflow: hidden;
            transition: grid-template-rows 0.35s ease;
          }
          .faq-answer > div {
            min-height: 0;
            overflow: hidden;
            padding: 0 36px;
            color: #666;
            font-size: 18px;
            line-height: 1.8;
          }
          .faq-item.active .faq-answer {
            grid-template-rows: 1fr;
          }
          .faq-item.active .faq-answer > div {
            padding-top: 25px;
            padding-bottom: 30px;
          }
          .faq-answer :global(p) {
            margin: 0 0 15px;
            padding: 0;
            color: inherit;
            font-size: inherit;
            line-height: inherit;
          }
          .faq-answer :global(p:last-child) { margin-bottom: 0; }
          .faq-answer :global(a) { color: #54c8e8; font-weight: 600; text-decoration: underline; }
          .faq-answer :global(a:hover) { color: #ff9017; }

          .faq-item.active .faq-question {
            border-bottom: 1px solid #ededed;
          }

          /* TABLET */
          @media (max-width: 991px) {
            .sup-faq-section {
              padding: 60px 0;
            }

            .faq-title {
              font-size: 32px;
            }

            .faq-question {
              min-height: 90px;
              padding: 22px 28px;
              font-size: 18px;
            }

            .faq-answer > div { padding-left: 28px; padding-right: 28px; font-size: 16px; }
          }

          /* MOBILE */
          @media (max-width: 767px) {
            .sup-faq-section {
              padding: 50px 0 60px;
            }

            .faq-title {
              margin-bottom: 25px;
              font-size: 28px;
              letter-spacing: -0.5px;
            }

            .faq-list {
              gap: 10px;
            }

            .faq-item {
              border-radius: 14px;
            }

            .faq-question {
              min-height: 75px;
              padding: 20px;
              gap: 15px;
              font-size: 16px;
            }

            .faq-toggle {
              width: 36px;
              height: 36px;
              flex-basis: 36px;
              font-size: 23px;
            }

            .faq-answer > div { padding-left: 20px; padding-right: 20px; font-size: 14px; line-height: 1.7; }
            .faq-item.active .faq-answer > div { padding-top: 18px; padding-bottom: 24px; }
          }


          .related-section {
            padding: 80px 0;
            background: #fff;
          }

          .related-title {
            margin: 0 0 40px;
            font-size: 42px;
            line-height: 1.1;
            color: var(--navy);
          }

          .related-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }

          .related-card {
            overflow: hidden;
            border-radius: 24px;
            background: #f7f8f9;
          }

          .related-image-placeholder {
            width: 100%;
            aspect-ratio: 1.25 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #e7f4fa;
            text-align: center;
            position: relative;
          }

          .related-card:nth-child(2) .related-image-placeholder {
            background: #e7f7f2;
          }

          .related-card:nth-child(3) .related-image-placeholder {
            background: #fff2dc;
          }

          .related-image-placeholder span {
            color: #ff8a16;
            font-size: 15px;
            font-weight: 700;
          }

          .related-card-content {
            padding: 28px;
          }

          .related-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
            padding: 6px 25px;
            border-radius: 30px;
            background: #222e34;
            color: #fff !important;
            font-size: 13px;
            font-weight: 700;
            position: absolute;
            left: 5%;
            top: 5%;
          }

          .related-card h3 {
            margin: 0 0 8px;
            font-size: 26px;
            line-height: 1.2;
            color: var(--navy);
          }

          .related-price {
            display: flex;
            align-items: baseline;
            gap: 4px;
            margin: 0 0 25px;
            color: #ff8a16;
            font-size: 20px;
            font-weight: 700;
          }

          .related-btn {
            width: 100%;
            min-height: 55px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            background: #ff8a16;
            color: #fff;
            text-decoration: none;
            font-size: 18px;
            font-weight: 700;
            transition: 0.25s ease;
          }

          .related-btn:hover {
            background: #e97800;
            transform: translateY(-2px);
          }

          @media (max-width: 991px) {
            .sup-booking-intro {
              padding: 70px 0;
            }

            .sup-booking-content h2 {
              font-size: 30px;
            }

            .sup-booking-content p {
              font-size: 18px;
            }

            .sup-booking-btn {
              font-size: 20px;
            }
              
            .related-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 767px) {
            .sup-booking-intro {
              padding: 55px 0 60px;
            }

            .sup-booking-content h2 {
              margin-bottom: 22px;
              font-size: 25px;
              line-height: 1.08;
              letter-spacing: -1px;
            }

            .sup-booking-content p {
              font-size: 16px;
              line-height: 1.7;
            }

            .sup-booking-actions {
              flex-direction: column;
              align-items: flex-start;
              gap: 18px;
              margin-top: 35px;
            }

            .sup-booking-btn {
              min-width: 190px;
              min-height: 62px;
              padding: 15px 30px;

              border-radius: 12px;

              font-size: 18px;
            }

            .sup-booking-price {
              font-size: 16px;
            }
              
            .related-section {
              padding: 55px 0;
            }

            .related-title {
              margin-bottom: 28px;
              font-size: 32px;
            }

            .related-grid {
              grid-template-columns: 1fr;
              gap: 22px;
            }

            .related-card-content {
              padding: 22px;
            }

            .related-card h3 {
              font-size: 22px;
            }
          }

          @media (max-width: 991px) {
            .sup-section {
              padding: 75px 0;
            }

            .benefits-grid {
              grid-template-columns: 1fr 1fr;
            }

            .details-layout {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 767px) {
            .sup-container {
              width: min(100% - 30px, 1180px);
            }

            h2 {
              font-size: 36px;
              letter-spacing: -1.5px;
            }

            .benefits-grid {
              grid-template-columns: 1fr;
            }

            .details-section {
              padding: 45px 0;
            }

            .info-panel {
              padding: 24px 20px;
              border-radius: 16px;
            }

            .session-row {
              grid-template-columns: 22px minmax(75px, 0.85fr) minmax(0, 1fr);
              gap: 10px;
              font-size: 14px;
            }

            .booking-strip {
              padding: 30px 24px;
              flex-direction: column;
              align-items: stretch;
              text-align: center;
            }

            .booking-strip strong {
              font-size: 30px;
            }

            .booking-strip a {
              min-width: 0;
              width: 100%;
            }

            .video-container {
              width: min(100% - 30px, 900px);
            }

          }

          @media (max-width: 480px) {
            .sup-btn {
              width: 100%;
            }

            .session-row {
              grid-template-columns: 22px minmax(70px, 0.85fr) minmax(0, 1fr);
            }

            .detail-label {
              font-weight: 600;
            }
          }


          /* CAMP ACTIVITIES */

          .camp-activities-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }

          .camp-activity {
            min-height: 110px;
            padding: 16px 10px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 10px;
            background: #fff;
            border: 1px solid #e5e8ea;
            border-radius: 12px;
            text-align: center;
            font-size: 14px;
            line-height: 1.4;
          }

          .camp-activity svg {
            width: 26px;
            height: 26px;
          }

          .camp-activities-note {
            margin: 20px 0 0;
            font-size: 14px;
            line-height: 1.7;
          }

          /* WHAT KIDS GAIN */

          .camp-gain-list {
            display: flex;
            flex-wrap: wrap;
            gap: 9px;
          }

          .camp-gain-tag {
            padding: 8px 16px;
            background: #fff;
            border: 1px solid #e1e5e7;
            border-radius: 30px;
            color: #555;
            font-size: 13px;
          }

          /* NEXT CAMP */

          .camp-date-notice {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 18px;
            margin-bottom: 14px;
            border-radius: 12px;
            background: #fff;
          }

          .camp-date-notice svg {
            width: 24px;
            height: 24px;
            stroke: #ff9017;
          }

          /* CLASSES AND PACKAGES */

          .camp-next-panel {
            padding: 28px;
            background: #f5f6f7;
            border-radius: 24px;
            min-width: 0;
          }

          .camp-next-panel .panel-title {
            margin: 0 0 24px;
            color: #71787c;
            font-size: 20px;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: 1.6px;
            text-transform: none;
          }

          .camp-package-list {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .camp-package {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            padding: 20px;
            background: #fff;
            border: 1px solid #e1e5e7;
            border-radius: 14px;
          }

          .camp-package-content {
            flex: 1;
            min-width: 0;
          }

          /* PACKAGE TITLE AND SAVING */

          .camp-package-heading {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 6px 9px;
          }

          .camp-package-title {
            color: #202d33;
            font-size: 18px;
            font-weight: 800;
            line-height: 1.35;
          }

          .camp-saving {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 4px 12px;
            margin: 0;
            background: #ff9017;
            color: #fff;
            border-radius: 30px;
            font-size: 12px;
            font-weight: 700;
            line-height: 1.3;
            white-space: nowrap;
          }

          /* PACKAGE DESCRIPTION */

          .camp-package p {
            margin: 8px 0 0;
            color: #8e989f;
            font-size: 15px;
            font-weight: 400;
            line-height: 1.55;
          }

          /* PACKAGE PRICE */

          .camp-package-price {
            display: inline-flex;
            align-items: center;
            justify-content: flex-end;
            flex-shrink: 0;
            gap: 5px;
            color: #f59138;
            font-size: 25px;
            font-weight: 800;
            line-height: 1.2;
            white-space: nowrap;
          }

          .camp-package-price :global(svg) {
            width: 0.85em;
            height: 0.85em;
            flex-shrink: 0;
            color: inherit;
          }

          /* BOOKING BUTTON */

          .camp-message-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: 100%;
            min-height: 76px;
            padding: 20px;
            margin-top: 18px;
            background: #e99a45;
            color: #fff;
            border-radius: 14px;
            font-size: 20px;
            font-weight: 800;
            line-height: 1.4;
            text-align: center;
            text-decoration: none;
            transition: background 0.25s ease;
          }

          .camp-message-btn:hover {
            background: #ff9017;
            color: #fff;
          }

          /* BOOKING NOTE */

          .camp-booking-note {
            margin: 16px 0 0;
            color: #8e989f;
            font-size: 15px;
            font-weight: 400;
            line-height: 1.6;
            text-align: center;
          }

          /* RESPONSIVE */

          @media (max-width: 480px) {
            .camp-activities-grid {
              gap: 8px;
            }

            .camp-activity {
              min-height: 100px;
              padding: 12px 6px;
              font-size: 12px;
            }

            .camp-package {
              padding: 15px;
            }

            .camp-package-price {
              font-size: 17px;
            }
          }


          .detail-icon svg,
          .good-row svg {
            width: 20px;
            height: 20px;
            flex-shrink: 0;
          }

          .camp-activity svg {
            width: 26px;
            height: 26px;
          }

          .camp-date-notice svg {
            width: 24px;
            height: 24px;
          }

        `}</style>
      </main>

      <SiteFooter />
    </>
  );
}

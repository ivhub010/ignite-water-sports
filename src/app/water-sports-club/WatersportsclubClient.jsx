'use client';

import { useState } from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import "dirham/css";
import { DirhamIcon } from "dirham/react";

const BOOKING_URL = 'https://api.whatsapp.com/send?phone=971522495311&text=I%20would%20like%20more%20information%20on%20your%20Water%20sports%20club';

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
  {
    icon: 'users',
    label: 'Ages',
    value: 'From 3 to 11',
  },
  {
    icon: 'calendar',
    label: 'Day',
    value: 'Saturdays',
  },
  {
    icon: 'clock',
    label: 'Time',
    value: '8:30am - 9:30am',
  },
  {
    icon: 'pin',
    label: 'Location',
    value: 'RIVA Beach Club, Palm Jumeirah',
  },
  {
    icon: 'heart',
    label: 'Run by',
    value: 'IGNITE Water Sports',
  },
];


const kidsActivities = [
  { icon: 'waves', title: 'Standup paddle boarding' },
  { icon: 'kayak', title: 'Kayaking' },
  { icon: 'droplet', title: 'Water park' },
  { icon: 'snorkel', title: 'Snorkelling' },
  { icon: 'flag', title: 'Games and challenges' },
  { icon: 'ball', title: 'Swim-rescue skills' },
  { icon: 'leaf', title: 'Beach clean-ups' },
  { icon: 'run', title: 'Fitness activities' },
];



const kidsGain = [
  'Friendships',
  'Teamwork',
  'Cooperation',
  'Leadership',
  'Communication',
  'Confidence',
];


const included = [
  'Certified instructors and experienced staff',
  'Latest safety equipment and protocols',
  'Lifeguard and first aid trained staff',
  'Dubai Maritime Authority licensed',
];



const goodToKnow = [
  {
    icon: 'shirt',
    text: 'Bring swimwear, sunscreen, and a water bottle',
  },
  {
    icon: 'car',
    text: 'Free parking available at RIVA Beach Club',
  },
];


const campPackages = [
  {
    title: '5 days',
    description: '3 hours a day, AED 200 per day',
    price: 1000,
    saving: 'Save AED 250',
  },
  {
    title: '1 day',
    description: '3 hours',
    price: 250,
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
    question: 'Is the club running at the moment?',
    answer:
      'No. The club is not running at the moment. <b><a href="https://api.whatsapp.com/send?phone=971522495311&text=I%20would%20like%20more%20information%20on%20your%20club" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></b> to ask about the club.',
  },
  {
    question: 'What ages is the club for?',
    answer:
      'The club has two age groups: 3 to 5 years, and 6 to 11 years, so every activity suits the age of the child.',
  },
  {
    question: 'When does the club meet?',
    answer:
      'When it is running, the club meets on Saturdays from 8:30am to 9:30am at RIVA Beach Club.',
  },
  {
    question: 'What do the kids do?',
    answer:
      'Kids try standup paddle boarding, kayaking, the IGNITE water park, snorkelling, games and challenges, swim-rescue skills, beach clean-ups and fitness activities.',
  },
  {
    question: 'Is parking available?',
    answer: `
      <p>
        Yes. Free parking is available at RIVA Beach Club on Palm Jumeirah.
      </p>

      <p>
        Please park in Building 7 first, then try Building 8 if needed.
        If Building 8 is full, you will need to do a short loop to return
        to RIVA. Please make sure you have tried Building 7 first before
        doing so.
      </p>

      <p>
        <b>Building 7:</b> After passing Palma Residences, take a sharp
        right down the ramp to access the basement parking.
      </p>

      <p>
        <b>Building 8:</b> After passing the RIVA signage, continue to
        the next building (Building 8), then turn right down the ramp
        to access the basement parking.
      </p>

      <p>
        <b>
          <a
            href="https://maps.app.goo.gl/36hc7S4XwKSMNZcb6"
            target="_blank"
            rel="noopener noreferrer"
          >
            Directions to RIVA
          </a>
        </b>
      </p>
    `,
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


    case 'snorkel':
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="14" rx="3" />
          <circle cx="12" cy="11" r="3" />
          <path d="M19 8h3v10a3 3 0 0 1-3 3h-3" />
        </svg>
      );

    case 'leaf':
      return (
        <svg {...common}>
          <path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z" />
          <path d="M4 21c3-6 7-9 12-12" />
        </svg>
      );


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


export function WatersportsclubClient() {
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
                IGNITE Water Sports Club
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
                Saturday sessions at RIVA Beach Club for kids aged 3 to 11. The club is not running at the moment.
              </p>

              <div className="sup-booking-actions">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sup-booking-btn"
                >
                  Ask about the club
                </a>

                <span className="sup-booking-price">
                  Saturdays, 8:30am - 9:30am when running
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
                <h2 className="panel-title">Club details</h2>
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
                <h2 className="panel-title">What kids do</h2>

                <div className="camp-activities-grid">
                  {kidsActivities.map((item) => (
                    <div className="camp-activity" key={item.title}>
                      <LineIcon name={item.icon} />
                      <span>{item.title}</span>
                    </div>
                  ))}
                </div>

                
                <p className="camp-activities-note">
                  Outdoor adventures and water activities designed to develop
                  skills, boost confidence and promote teamwork.
                </p>

              </div>

              <div className="info-panel">
                <h2 className="panel-title">What kids gain</h2>

                <div className="camp-gain-list">
                  {kidsGain.map((item) => (
                    <span className="camp-gain-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>


            <div className="details-column">
                            
              <div className="info-panel camp-next-panel">
                <h2 className="panel-title">Club status</h2>

                <div className="camp-date-notice">
                  <LineIcon name="calendar" />
                  <strong>Not running at the moment</strong>
                </div>

                <p className="club-status-description">
                  Enrolment is closed while the club is not running.
                  Message us to ask about the club.
                </p>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="camp-message-btn"
                >
                  Message us about the club
                </a>

                <p className="camp-booking-note">
                  Online enrolment opens when the club returns
                </p>
              </div>

              <div className="info-panel">
                <h2 className="panel-title">What’s included</h2>
                <div className="included-list">
                  {included.map((item) => (
                    <div className="included-row" key={item}>
                      <span className="check">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="info-panel">
                <h2 className="panel-title">Good to know</h2>
                <div className="good-list">
                  {goodToKnow.map((item) => (
                    <div className="good-row" key={item.text}>
                      <span className="detail-icon"><LineIcon name={item.icon} /></span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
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
                  <LineIcon name="calendar" />
                  <span>Saturday sessions at RIVA Beach Club</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="heart" />
                  <span>Run by IGNITE Water Sports</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="users" />
                  <span>Kids aged 3 to 11</span>
                </div>

                <div className="video-feature">
                  <LineIcon name="shield" />
                  <span>Certified instructors on hand</span>
                </div>
              </div>
            </div>

            <div className="video-media">
              <div className="video-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/63fszyVmKWc?rel=0"
                  title="IGNITE Water Sports - Stand-Up Paddleboarding"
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
                      src="/watersports/kidscamp1.png"
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  <span className="related-badge">Kayak</span>
                </div>

                <div className="related-card-content">

                  <h3>Kids Camp</h3>

                  <p className="related-price">
                   From <DirhamIcon size="1em" /> 250, ages 6 to 12
                  </p>

                  <a
                    href="/kids-camp"
                    className="related-btn"
                    target='_blank'
                  >
                    Learn More
                  </a>
                </div>
              </article>
              
              <article className="related-card">
                <div className="related-image-placeholder">
                  <img
                      src="https://ignitewatersports.com/wp-content/uploads/2024/02/IWS-New-Website-Banner-1-1.png"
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

                  <h3>Kids Kayak</h3>

                  <p className="related-price">
                    <DirhamIcon size="1em" /> 50, ages 6 to 10, with a parent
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
                      src="/watersports/water-park.jpg"
                      alt="Kids on the inflatable water park at RIVA Beach Club, Palm Jumeirah"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    <span className="related-badge">Water park</span>
                </div>

                <div className="related-card-content">

                  <h3>Inflatable water park</h3>

                  <p className="related-price">
                     <DirhamIcon size="1em" /> 100 per child
                  </p>

                  <a
                    href="https://book.ignitewatersports.com/?type=rentals&section=5"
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
            background-image:linear-gradient(rgba(0, 0, 0, 0.2),rgba(0, 0, 0, 0.5)), url("/watersports/IWS-New-Website-Banner-1.png") !important;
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
            grid-template-columns: 22px 130px 1fr;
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
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.35s ease;
          }

          .faq-answer p {
            margin: 0;
            padding: 25px 36px 30px;

            color: #666;
            font-size: 18px;
            font-weight: 400;
            line-height: 1.8;
          }

          /* OPEN FAQ */
          .faq-item.active .faq-answer {
            max-height: 500px;
          }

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

            .faq-answer p {
              padding: 22px 28px 28px;
              font-size: 16px;
            }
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

            .faq-answer p {
              padding: 18px 20px 24px;
              font-size: 14px;
              line-height: 1.7;
            }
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
              grid-template-columns: 22px 105px 1fr;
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
              grid-template-columns: 22px 1fr;
            }

            .session-row strong {
              grid-column: 2;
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

          .camp-package-list {
            display: grid;
            gap: 12px;
          }

          .camp-package {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            padding: 20px;
            background: #fff;
            border: 1px solid #e5e8ea;
            border-radius: 14px;
          }

          .camp-package > div {
            flex: 1;
          }

          .camp-package strong {
            color: #26343b;
          }

          .camp-package p {
            margin: 5px 0 0;
            color: #8a9297;
            font-size: 13px;
            line-height: 1.5;
          }

          .camp-saving {
            display: table;
            margin-top: 5px;
            padding: 3px 9px;
            background: #e0f5eb;
            color: #26956b;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 700;
          }

          .camp-package-price {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            color: #ff9017 !important;
            font-size: 20px;
            white-space: nowrap;
          }

          .camp-message-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 18px 20px;
            margin-top: 16px;
            background: #f39836;
            color: #fff;
            border-radius: 12px;
            font-weight: 700;
            text-align: center;
            text-decoration: none;
            transition: background 0.2s;
          }

          .camp-message-btn:hover {
            background: #ff8a12;
            color: #fff;
          }

          .camp-booking-note {
            margin: 12px 0 0;
            color: #8a9297;
            font-size: 12px;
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


          /* Club status */
          .club-status-description {
            margin: 18px 0 20px;
            color: #777;
            font-size: 15px;
            line-height: 1.75;
          }

          .camp-next-panel .camp-date-notice {
            padding: 20px;
            margin-bottom: 18px;
          }

          .camp-next-panel .camp-date-notice strong {
            font-size: 17px;
            line-height: 1.4;
          }

          .camp-next-panel .camp-message-btn {
            margin-top: 18px;
          }

          .camp-next-panel .camp-booking-note {
            max-width: 260px;
            margin: 14px auto 0;
            line-height: 1.6;
          }

          /* Club activities: four columns */
          .camp-activities-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
          }

          .camp-activity {
            min-width: 0;
            min-height: 115px;
            padding: 12px 6px;
            font-size: 13px;
            overflow-wrap: break-word;
          }

          .camp-activity svg {
            width: 26px;
            height: 26px;
          }

          /* Club benefits */
          .camp-gain-list {
            gap: 10px;
          }

          .camp-gain-tag {
            padding: 8px 18px;
            font-size: 14px;
          }

          /* Responsive */
          @media (max-width: 600px) {
            .camp-activities-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .camp-activity {
              min-height: 105px;
            }
          }

        `}</style>
      </main>

      <SiteFooter />
    </>
  );
}

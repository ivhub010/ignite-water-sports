'use client';

import { useState } from 'react';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import 'dirham/css';
import { DirhamIcon } from 'dirham/react';
import EventBookingPopup from '@/components/booking/EventBookingPopup';

// Replace this with the event-specific booking URL when available.
const POSTER_URL =
  'https://ignitewatersports.com/wp-content/uploads/2026/12/new-year-new-you.jpg';

const BASE_PRICE = 99;
const BEACH_ACCESS_PRICE = 99;

const schedule = [
  { time: '7:00', title: 'Beach yoga' },
  { time: '8:00', title: 'Ice plunges', detail: 'Available until 12:00pm' },
  { time: '8:15', title: 'Boot camp' },
  { time: 'All day', title: 'SUP or kayak rental', detail: '1 hour, redeem anytime', muted: true },
];

const sessions = [
  { id: 'yoga', title: 'Beach yoga 7:00am' },
  {
    id: 'ice',
    title: 'Ice plunges 8:00am - 12:00pm',
    description: 'Anytime during the morning',
  },
  { id: 'bootcamp', title: 'Boot camp 8:15am' },
  {
    id: 'rental',
    title: 'SUP or kayak rental',
    description: '1 hour, redeem anytime',
  },
];

export default function NewYearNewYouClient() {
  const [selected, setSelected] = useState({
    yoga: true,
    ice: true,
    bootcamp: true,
    rental: true,
  });
  const [beachAccess, setBeachAccess] = useState(false);
  const [activeBooking, setActiveBooking] = useState(null);

  const total = BASE_PRICE + (beachAccess ? BEACH_ACCESS_PRICE : 0);

  function toggleSession(id) {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleBooking() {
    setActiveBooking({
      eventId: 'new-year-new-you',
      title: 'New Year New You',
      date: '2027-01-16',
      dateLabel: 'Saturday, 16 January 2027',
      time: '7:00am start',
      location: 'RIVA Beach Club, Palm Jumeirah',
      basePrice: 99,
      bookingFee: 0,

      sessions: sessions.filter(
        (session) => selected[session.id]
      ),

      addOns: beachAccess
        ? [
            {
              id: 'riva-beach-access',
              title: 'Access to RIVA Beach Club',
              description:
                'Full day beach access; AED 89 redeemable on F&B included',
              amount: 99,
            },
          ]
        : [],
    });
  }

  return (
    <>
      <SiteHeader />

      <main className="new-year-page">
        <div className="new-year-wrap">
          <header className="new-year-hero">
            <p className="eyebrow">COMMUNITY EVENTS</p>
            <h1>New Year New You</h1>
            <p className="subtitle">
              Make your resolutions happen. An IGNITE community session at RIVA.
            </p>

            <div className="hero-badges">
              <span>▦ &nbsp; Saturday, 16 January 2027</span>
              <span>◷ &nbsp; 7:00am start</span>
              <span className="price-badge">
                <DirhamIcon size="1em" /> 99
              </span>
            </div>
          </header>

          <div className="new-year-grid">
            <div className="new-year-left">
              <section
                className="poster-shell"
                aria-label="IGNITE New Year New You event poster"
              >
                <img
                  className="event-poster"
                  src={POSTER_URL}
                  alt="IGNITE New Year New You community session poster"
                  width={1080}
                  height={1080}
                />
              </section>

              <section className="info-panel">
                <h2>MORNING SCHEDULE</h2>
                <div className="schedule-list">
                  {schedule.map((item) => (
                    <div className="schedule-row" key={item.title}>
                      <span className="schedule-time">{item.time}</span>
                      <span
                        className={`schedule-dot${item.muted ? ' muted' : ''}`}
                        aria-hidden="true"
                      />
                      <div>
                        <strong>{item.title}</strong>
                        {item.detail && <p>{item.detail}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="info-panel">
                <h2>EVENT DETAILS</h2>
                <ul className="details-list">
                  <li><span aria-hidden="true">⌖</span>RIVA Beach Club, Palm Jumeirah</li>
                  <li><span aria-hidden="true">☆</span>Partner giveaways and a whole lot more</li>
                  <li><span aria-hidden="true">♧</span>Limited spots, book early</li>
                  <li><span aria-hidden="true">✉</span>Confirmation email on booking</li>
                </ul>
              </section>
            </div>

            <aside id="booking" className="booking-panel">
              <div className="booking-heading">
                <h2>CHOOSE YOUR SESSIONS</h2>
                <span>Everything<br />included</span>
              </div>

              <div className="session-list">
                {sessions.map((session) => (
                  <label
                    className={`session-option${selected[session.id] ? ' selected' : ''}`}
                    key={session.id}
                  >
                    <input
                      type="checkbox"
                      checked={selected[session.id]}
                      onChange={() => toggleSession(session.id)}
                    />
                    <span className="check-mark" aria-hidden="true">✓</span>
                    <span className="session-copy">
                      <strong>{session.title}</strong>
                      {session.description && <small>{session.description}</small>}
                    </span>
                    <span className="included">Included</span>
                  </label>
                ))}
              </div>

              <h3 className="addon-title">ADD-ON</h3>
              <label className={`session-option addon${beachAccess ? ' selected' : ''}`}>
                <input
                  type="checkbox"
                  checked={beachAccess}
                  onChange={(e) => setBeachAccess(e.target.checked)}
                />
                <span className="check-mark" aria-hidden="true">✓</span>
                <span className="session-copy">
                  <strong>Access to RIVA Beach Club</strong>
                  <small>Full day beach access</small>
                  <em>
                    ✓ <DirhamIcon size="1em" /> 89 redeemable on F&amp;B included
                  </em>
                </span>
                <span className="included">
                  +<DirhamIcon size="1em" /> 99
                </span>
              </label>

              <div className="total-row">
                <span>Total</span>
                <strong aria-live="polite">
                  <DirhamIcon size="1em" /> {total}
                </strong>
              </div>

              <button type="button" className="book-button" onClick={handleBooking}>
                BOOK NOW
              </button>
              <p className="booking-note">
                Confirmation email sent instantly on booking
              </p>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />

      <EventBookingPopup
        open={Boolean(activeBooking)}
        booking={activeBooking}
        onClose={() => setActiveBooking(null)}
      />

      <style jsx>{`
        .new-year-page{font-family:"Aaux Pro","Plus Jakarta Sans",sans-serif;color:#253238;background:#fff;padding:36px 20px 80px}
        .new-year-wrap{max-width:1160px;margin:0 auto}
        .new-year-hero{color:#fff;background:#223238;border-radius:18px;margin-bottom:22px;padding:30px 34px}
        .eyebrow{color:#a4b0b5;letter-spacing:1.5px;margin:0 0 12px;font-size:12px;font-weight:800}
        .new-year-hero h1{color:#fff;margin:0 0 10px;font-size:max(28px,min(3.5vw,40px));line-height:1.15}
        .subtitle{color:#c6ced0;margin:0 0 22px;font-size:15px}
        .hero-badges{flex-wrap:wrap;align-items:center;gap:10px;display:flex}
        .hero-badges > span{color:#e3e8e9;background:#3a4a50;border-radius:30px;padding:8px 14px;font-size:13px;font-weight:600}
        .hero-badges .price-badge{color:#fff;background:#ff9017;font-weight:800}
        .new-year-grid{grid-template-columns:minmax(0,1.38fr) minmax(310px,.82fr);align-items:start;gap:24px;display:grid}
        .new-year-left{gap:18px;min-width:0;display:grid}
        .poster-shell{background:#f7f8f9;border-radius:16px;padding:14px;position:relative}
        .event-poster{aspect-ratio:1;object-fit:contain;border-radius:12px;width:100%;height:auto;display:block}
        .info-panel,.booking-panel{background:#f7f8f9;border-radius:17px;padding:26px}
        .info-panel h2,.booking-heading h2,.addon-title{letter-spacing:1px;color:#7c878b;margin:0 0 20px;font-size:13px;font-weight:800}
        .schedule-list{gap:19px;display:grid}
        .schedule-row{grid-template-columns:52px 12px 1fr;align-items:start;gap:12px;display:grid}
        .schedule-time{color:#929b9f;font-size:13px}
        .schedule-dot{background:#ff9017;border-radius:50%;width:9px;height:9px;margin-top:5px}
        .schedule-dot.muted{background:#cbd0d2}
        .schedule-row strong{font-size:15px}
        .schedule-row p{color:#889398;margin:4px 0 0;font-size:13px}
        .details-list{margin:0;padding:0;list-style:none}
        .details-list li{color:#69767b;border-bottom:1px solid #e7eaec;align-items:center;gap:14px;padding:12px 0;font-size:14px;display:flex}
        .details-list li:last-child{border-bottom:0}
        .details-list li span{color:#50c5e5;min-width:22px;font-size:20px}
        .booking-panel{scroll-margin-top:120px}
        .booking-heading{justify-content:space-between;align-items:start;gap:10px;display:flex}
        .booking-heading span{color:#ff9017;font-size:12px;font-weight:800;line-height:1.3;text-align:right}
        .session-list{gap:12px;display:grid}
        .session-option{cursor:pointer;background:#fff;border:2px solid #e9ecee;border-radius:13px;align-items:center;gap:12px;min-height:82px;padding:16px 13px;display:flex;position:relative}
        .session-option.selected{background:#fff8f1;border-color:#ffb465}
        .session-option input{opacity:0;width:1px;height:1px;position:absolute}
        .check-mark{color:transparent;text-align:center;border:1px solid #cfd5d7;border-radius:4px;flex-shrink:0;width:19px;height:19px;font-size:14px;line-height:17px}
        .selected .check-mark{color:#fff;background:#ff9017;border-color:#ff9017}
        .session-option:focus-within{outline-offset:2px;outline:2px solid #54c8e8}
        .session-copy{flex-direction:column;flex:1;gap:4px;min-width:0;display:flex}
        .session-copy strong{font-size:14px;line-height:1.35}
        .session-copy small{color:#879296;font-size:12px}
        .included{color:#ff9017;white-space:nowrap;font-size:12px;font-weight:800}
        .addon-title{margin-top:24px;margin-bottom:10px}
        .session-copy em{color:#54c8e8;font-size:11px;font-style:normal;line-height:1.3}
        .total-row{color:#7e8a8f;background:#edf0f1;border-radius:12px;justify-content:space-between;align-items:center;margin-top:20px;padding:17px;font-size:14px;display:flex}
        .total-row strong{color:#253238;font-size:23px}
        .book-button{color:#fff;cursor:pointer;background:#ff9017;border:0;border-radius:11px;width:100%;margin-top:12px;padding:17px;font-size:17px;font-weight:800;display:block;font-family:inherit}
        .book-button:hover{background:#fff}
        .booking-note{text-align:center;color:#8c989c;margin:12px 0 0;font-size:12px}
        @media (max-width:780px){.new-year-grid{grid-template-columns:1fr}}
        @media (max-width:480px){.new-year-page{padding:22px 12px 60px}.new-year-hero{padding:24px 20px}.info-panel,.booking-panel{padding:19px}.session-option{gap:8px;padding:12px 9px}.session-copy strong{font-size:13px}.included{font-size:11px}}
      `}</style>
    </>
  );
}

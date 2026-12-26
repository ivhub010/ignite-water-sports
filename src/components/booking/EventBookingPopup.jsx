'use client';

import { useEffect, useId, useRef, useState } from 'react';
import 'dirham/css';
import { DirhamIcon } from 'dirham/react';

// One shared endpoint for all events. A page can override it with paymentUrl.
const DEFAULT_PAYMENT_URL = process.env.NEXT_PUBLIC_EVENT_PAYMENT_URL || 'https://book.ignitewatersports.com/eventbook.php';
const PROMO_URL = 'https://book.ignitewatersports.com/checkpromo.php';
/**
 * booking: {
 *   eventId, title, date (YYYY-MM-DD), dateLabel, time, location,
 *   basePrice (total for this booking), sessions: [{ id, title, description? }],
 *   addOns: [{ id, title, description?, amount }], bookingFee?: number
 * }
 * paymentUrl: PHP endpoint that receives a standard POST.
 * validateVoucher: optional async ({ code, booking }) => { valid, discount, message? }
 * Prices and all selected IDs must be validated again on the server.
 */
export default function EventBookingPopup({ open, ...props }) {
  return open ? <BookingDialog {...props} /> : null;
}

function Money({ amount }) {
  return (
    <span className="eb-money">
      <DirhamIcon size="0.8em" /> {Number(amount).toLocaleString('en-AE', {
        maximumFractionDigits: 2,
      })}
    </span>
  );
}

function BookingDialog({
  booking,
  onClose,
  paymentUrl = DEFAULT_PAYMENT_URL,
  safetyRulesUrl = '/safety-rules',
  bookingTermsUrl = '/booking-terms',
  paymentMethods = '',
}) {
  const dialogRef = useRef(null);
  const submittingRef = useRef(false);
  const voucherRequest = useRef(0);
  const headingId = useId();
  const [voucher, setVoucher] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState(null);
  const [voucherMessage, setVoucherMessage] = useState('');
  const [voucherBusy, setVoucherBusy] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const sessions = booking.sessions ?? [];
  const addOns = booking.addOns ?? [];
  const basePrice = booking.basePrice ?? 0;
  const addOnTotal = addOns.reduce((sum, item) => sum + item.amount, 0);
  
  const basePriceFils = Math.round(basePrice * 100);

  const subtotalFils = Math.round(
    (basePrice + addOnTotal + bookingFee) * 100
  );

  const subtotal = subtotalFils / 100;

  const discountPercent =
    appliedVoucher?.discountPercent ?? 0;

  const discountBasisPoints = Math.round(
    discountPercent * 100
  );

  // Apply discount to event base price only
  const discountFils = Math.floor(
    (basePriceFils * discountBasisPoints + 5000) / 10000
  );

  const discount = discountFils / 100;

  const total = (subtotalFils - discountFils) / 100;

  const isFreeBooking =
    total === 0 &&
    (subtotalFils === 0 || discountPercent === 100);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      voucherRequest.current += 1;
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  // Native form submission navigates away. Restore the button if the browser
  // returns to this page from its back/forward cache.
  useEffect(() => {
    function restore() {
      submittingRef.current = false;
      setSubmitting(false);
    }
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);

  async function applyVoucher() {
    if (voucherBusy || submittingRef.current) return;

    const code = voucher.trim();

    setAppliedVoucher(null);
    setVoucherMessage('');
    setError('');

    if (!code) {
      setVoucherMessage('Enter a voucher code first.');
      return;
    }

    const request = ++voucherRequest.current;

    setVoucherBusy(true);

    try {
      const formData = new FormData();

      formData.append('voucher_code', code);

      const response = await fetch(PROMO_URL, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (request !== voucherRequest.current) return;

      const percent = result.discount_percent;

      if (
        !response.ok ||
        result.valid !== true ||
        typeof percent !== 'number' ||
        !Number.isFinite(percent) ||
        percent < 0 ||
        percent > 100
      ) {
        setVoucherMessage(
          result.message || 'Invalid voucher code.'
        );

        return;
      }

      setAppliedVoucher({
        code,
        discountPercent: percent,
      });

      setVoucherMessage(
        percent > 0
          ? `Voucher applied! You get ${percent}% off the event package.`
          : 'Voucher code applied.'
      );

    } catch {
      if (request === voucherRequest.current) {
        setVoucherMessage(
          'Unable to validate the voucher. Please try again.'
        );
      }
    } finally {
      if (request === voucherRequest.current) {
        setVoucherBusy(false);
      }
    }
  }

  function handleSubmit(e) {
    setError('');
    if (submittingRef.current || voucherBusy) {
      e.preventDefault();
      return;
    }
    const fields = new FormData(e.currentTarget);
    const name = String(fields.get('full_name') ?? '').trim();
    const mobile = String(fields.get('mobile') ?? '').trim();
    if (!name || !/^\+?[\d\s().-]+$/.test(mobile) ||
        mobile.replace(/\D/g, '').length < 7 ||
        mobile.replace(/\D/g, '').length > 15) {
      e.preventDefault();
      setError('Please enter your full name and a valid mobile number.');
      return;
    }
    if (voucher.trim() && appliedVoucher?.code !== voucher.trim()) {
      e.preventDefault();
      setError('Apply your voucher code or clear it before continuing.');
      return;
    }
    if (total < 0 || (total === 0 && !isFreeBooking)) {
      e.preventDefault();
      setError('Invalid booking amount.');
      return;
    }
    if (!paymentUrl) {
      e.preventDefault();
      setError('Online booking is not connected yet. Please try again later.');
      return;
    }
    // Let the browser POST the form to PHP, without exposing personal data in a URL.
    submittingRef.current = true;
    setSubmitting(true);
  }

  const bookingPayload = {
    ...booking,
    sessions,
    addOns,
    currency: 'AED',
    subtotal,
    discount,
    total,
  };

  return (
    <dialog
      ref={dialogRef}
      className="eb-dialog"
      aria-labelledby={headingId}
      onCancel={(e) => { e.preventDefault(); if (!submittingRef.current) onClose(); }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !submittingRef.current) onClose();
      }}
    >
      <div className="eb-shell">
        <header className="eb-header">
          <div>
            <h2 id={headingId}>Complete your booking</h2>
            <p>{booking.title}</p>
          </div>
          <button type="button" className="eb-close" onClick={onClose}
            disabled={submitting} aria-label="Close booking popup">×</button>
        </header>

        <form action={paymentUrl || undefined} method="post" onSubmit={handleSubmit} className="eb-grid">
          <section className="eb-details" aria-label="Your details">
            <h3>Your details</h3>
            <div className="eb-fields">
              <label>
                Full name
                <input name="full_name" autoComplete="name" placeholder="As on your ID" required maxLength={150} autoFocus />
              </label>
              <label>
                Mobile (WhatsApp)
                <input name="mobile" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" required maxLength={30} />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" placeholder="you@email.com" required maxLength={254} />
              </label>
              <div className="eb-voucher">

                <label htmlFor={headingId + '-voucher'}>
                  Voucher code
                </label>

                <div className="eb-voucher-row">

                  <input
                    id={headingId + '-voucher'}
                    value={voucher}
                    placeholder="Enter code"
                    maxLength={100}
                    disabled={voucherBusy || submitting}
                    onChange={(e) => {
                      setVoucher(e.target.value);
                      setAppliedVoucher(null);
                      setVoucherMessage('');
                      setError('');
                    }}
                  />

                  <button
                    type="button"
                    onClick={applyVoucher}
                    disabled={
                      voucherBusy ||
                      submitting ||
                      !!appliedVoucher
                    }
                    style={{
                      background: appliedVoucher
                        ? '#238636'
                        : '#223238',
                      opacity: appliedVoucher ? 1 : undefined,
                      flexShrink: 0,
                    }}
                  >
                    {voucherBusy
                      ? 'Checking...'
                      : appliedVoucher
                      ? 'Applied ✓'
                      : 'Apply'}
                  </button>

                </div>

                {voucherMessage && (
                  <p
                    role="status"
                    className={
                      appliedVoucher ? 'eb-success' : 'eb-error'
                    }
                  >
                    {voucherMessage}
                  </p>
                )}

              </div>
            </div>

            <div className="eb-terms">
              <input type="checkbox" id={headingId + '-terms'} name="terms_accepted" value="1" required />
              <div>
                <label htmlFor={headingId + '-terms'}>I agree to the </label> <a href={safetyRulesUrl} target="_blank" rel="noopener noreferrer">safety rules</a>
                {' and '}
                <a href={bookingTermsUrl} target="_blank" rel="noopener noreferrer">booking terms</a>.
              </div>
            </div>
          </section>

          <aside className="eb-summary" aria-label="Your booking">
            <h3>Your booking</h3>
            <h4>{booking.title}</h4>
            {booking.location && <p className="eb-location">{booking.location}</p>}
            <dl className="eb-rows">
              <div><dt>Date</dt><dd>{booking.dateLabel || booking.date}</dd></div>
              {booking.time && <div><dt>Time</dt><dd>{booking.time}</dd></div>}
              <div><dt>Event package</dt><dd><Money amount={basePrice} /></dd></div>
            </dl>
            <div className="eb-selection">
              <h5>Selected sessions</h5>
              {sessions.length > 0 ? (
                <ul>{sessions.map((session) => (
                  <li key={session.id}>
                    <span className="eb-tick" aria-hidden="true">✓</span>
                    <div>{session.title}{session.description && <small>{session.description}</small>}</div>
                  </li>
                ))}</ul>
              ) : <p>No individual sessions selected.</p>}
            </div>
            {addOns.length > 0 && (
              <div className="eb-selection">
                <h5>Add-ons</h5>
                <ul>{addOns.map((item) => (
                  <li key={item.id}>
                    <span className="eb-tick" aria-hidden="true">✓</span>
                    <div>{item.title}{item.description && <small>{item.description}</small>}</div>
                    <strong><Money amount={item.amount} /></strong>
                  </li>
                ))}</ul>
              </div>
            )}

            {appliedVoucher && (
            <dl className="eb-rows eb-fees">

              <div>
                <dt>Subtotal</dt>
                <dd>
                  <Money amount={subtotal} />
                </dd>
              </div>

              {appliedVoucher && discountPercent > 0 && (
                <div className="eb-discount">
                  <dt>
                    Event discount ({discountPercent}%)
                  </dt>

                  <dd>
                    − <Money amount={discount} />
                  </dd>
                </div>
              )}

            </dl>
            )}

            <div className="eb-total"><span>Total</span><strong><Money amount={total} /></strong></div>

            <input type="hidden" name="event_id" value={booking.eventId} />
            <input type="hidden" name="booking" value={JSON.stringify(bookingPayload)} />
            <input type="hidden" name="voucher_code" value={appliedVoucher?.code ?? ''} />
            <button
              type="submit"
              className="eb-pay"
              disabled={submitting || voucherBusy}
            >
              {submitting
                ? isFreeBooking
                  ? 'Confirming booking...'
                  : 'Redirecting to payment...'
                : isFreeBooking
                  ? 'Confirm booking'
                  : <>Pay <Money amount={total} /></>
              }
            </button>

            {isFreeBooking && (
              <p className="eb-payment-note" style={{ color: '#86efac' }}>
                No payment required
              </p>
            )}
            {error && <p className="eb-error eb-submit-error" role="alert">{error}</p>}
            {paymentMethods && <p className="eb-payment-note">{paymentMethods}</p>}
          </aside>
        </form>
      </div>
      <style jsx>{`
        .eb-dialog{position:fixed;inset:0;margin:auto;border:0;padding:0;width:min(1100px,calc(100% - 36px));max-height:calc(100dvh - 36px);max-width:none;border-radius:22px;background:#fff;color:#223238;overflow:auto;box-shadow:0 24px 80px #0004;font-family:"Aaux Pro","Plus Jakarta Sans",sans-serif}
        .eb-dialog::backdrop{background:rgba(13,23,28,.65)}
        .eb-shell{padding:28px;box-sizing:border-box}
        .eb-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:24px}
        .eb-header h2{margin:0 0 5px;color:#223238;font-size:clamp(21px,3vw,28px);line-height:1.2;font-weight:800}
        .eb-header p{margin:0;color:#657177;font-size:15px}
        .eb-close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px !important;
          height: 40px !important;
          min-width: 40px !important;
          min-height: 40px !important;
          padding: 0 !important;
          margin: 0;
          border: none;
          border-radius: 50% !important;
          background: #f0f2f3;
          color: #223238;
          font-size: 26px;
          font-weight: 600;
          line-height: 1;
          cursor: pointer;
          flex-shrink: 0;
          box-sizing: border-box;
          transition: background 0.2s ease;
        }

        .eb-close:hover {
          background: #dfe4e6;
        }
        .eb-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:20px;align-items:start;margin:0}
        .eb-details,.eb-summary{border-radius:18px;padding:25px;min-width:0;box-sizing:border-box}
        .eb-details{background:#f6f7f8}
        .eb-summary{background:#222f35;color:#fff}
        .eb-details h3,.eb-summary h3{font-size:23px;font-weight:800;margin:0 0 22px;line-height:1.2}
        .eb-details h3{color:#223238}
        .eb-summary h3{color:#fff}
        .eb-fields {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }
        .eb-fields label{display:block;font-size:14px;font-weight:700;color:#223238;line-height:1.4}
        .eb-fields input {
          display: block;
          width: 100%;
          min-width: 0;
          height: 50px !important;
          min-height: 50px !important;
          max-height: 50px !important;
          margin: 8px 0 0;
          padding: 0 15px !important;
          font-family: inherit;
          font-weight: 400;
          font-size: 15px;
          color: #223238;
          background: #fff;
          border: 1px solid #dce1e3;
          border-radius: 11px;
          box-sizing: border-box;
        }
        .eb-fields input::placeholder{color:#899297}
        .eb-voucher-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .eb-voucher-row input {
          margin: 0;
          flex: 1;
          min-width: 0;
        }

        .eb-voucher-row button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 50px !important;
          min-height: 50px !important;
          padding: 0 20px !important;
          margin: 0;
          border: 0;
          border-radius: 11px;
          background: #223238;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
          box-sizing: border-box;
        }
        .eb-discount dt,
        .eb-discount dd {
          color: #86efac;
        }
        .eb-terms{display:flex;align-items:flex-start;gap:10px;margin-top:24px;color:#58666c;font-size:14px;line-height:1.65}
        .eb-terms input{appearance:auto;accent-color:#ff9017;flex-shrink:0;width:18px;height:18px;margin:3px 0 0;cursor:pointer}
        .eb-terms a{color:#08788e;text-decoration:underline;text-underline-offset:2px}
        .eb-error,.eb-success{font-size:13px;line-height:1.45;margin:7px 0 0;color:#a32626}
        .eb-success{color:#167344}
        .eb-submit-error{margin-top:12px;color:#ffb8b8}
        .eb-summary h4{font-size:19px;color:#fff;margin:0 0 5px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}
        .eb-location{font-size:14px;color:#aebbc0;margin:0;line-height:1.4}
        .eb-rows{display:grid;gap:12px;margin:19px 0 0;padding:17px 0;border-top:1px solid #46555c}
        .eb-rows>div{display:flex;justify-content:space-between;align-items:start;gap:10px;font-size:14px}
        .eb-rows dt{color:#b4c0c4}
        .eb-rows dd{margin:0;font-weight:700;text-align:right;overflow-wrap:anywhere}
        .eb-selection{margin:0;padding:16px 0;border-top:1px solid #46555c}
        .eb-selection h5{margin:0 0 12px;font-size:14px;font-weight:800;color:#fff}
        .eb-selection ul{list-style:none;margin:0;padding:0;display:grid;gap:11px}
        .eb-selection li{display:flex;align-items:flex-start;gap:8px;font-size:14px;color:#fff;line-height:1.4}
        .eb-selection li>div{flex:1;min-width:0;overflow-wrap:anywhere}
        .eb-selection small{display:block;color:#aebbc0;margin-top:3px;font-size:12px}
        .eb-selection p{margin:0;color:#aebbc0;font-size:13px}
        .eb-tick{color:#59cbe6;font-weight:800}
        .eb-fees{margin:0;padding-bottom:18px}
        .eb-total{border-top:1px solid #46555c;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:20px 0;font-size:18px;font-weight:800}
        .eb-total strong{font-size:clamp(25px,3vw,34px);color:white}
        .eb-pay{border:0;background:#ff9017;color:#fff;width:100%;border-radius:12px;padding:16px 12px;min-height:53px;font:inherit;font-weight:800;font-size:18px;cursor:pointer}
        .eb-pay:hover{background:#ed800a}
        .eb-payment-note{color:#aebbc0;text-align:center;font-size:13px;line-height:1.5;margin:15px 0 0}
        .eb-dialog :global(.eb-money){white-space:nowrap;display:inline-flex;align-items:baseline;gap:4px}
        .eb-dialog button:disabled{opacity:.6;cursor:not-allowed}
        .eb-dialog button:focus-visible,.eb-dialog input:focus-visible,.eb-dialog a:focus-visible{outline:2px solid #50c5e5;outline-offset:3px}
        @media(max-width:800px){.eb-grid{grid-template-columns:1fr}.eb-shell{padding:20px}.eb-details,.eb-summary{padding:20px}}
        @media(max-width:480px){.eb-dialog{width:calc(100% - 16px);max-height:calc(100dvh - 16px);border-radius:15px}.eb-shell{padding:14px}.eb-details,.eb-summary{padding:17px}.eb-fields{grid-template-columns:1fr}.eb-header{margin-bottom:16px}}
      `}</style>
    </dialog>
  );
}

import Link from 'next/link';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';

export const metadata = {
  title: 'Booking Payment | IGNITE Water Sports',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export const dynamic = 'force-dynamic';

const STATUS_URL =
  'https://book.ignitewatersports.com/booking-confirmation.php';

async function getBookingStatus(ref) {
  if (typeof ref !== 'string' || !/^[0-9]{8}[a-f0-9]{32}$/.test(ref)) {
    return { status: 'unknown' };
  }

  const url = new URL(STATUS_URL);
  url.searchParams.set('view', 'status');
  url.searchParams.set('f', ref);

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return { status: 'unknown' };
    if (!response.ok) return { status: 'pending' };
    const result = await response.json();
    return ['success', 'failed', 'pending', 'unknown'].includes(result.status)
      ? result
      : { status: 'pending' };
  } catch {
    return { status: 'pending' };
  }
}

const content = {
  success: {
    icon: '✓',
    accent: '#167a45',
    background: '#e6f5ed',
    title: 'Booking confirmed!',
    message: 'Thank you for booking with IGNITE. We look forward to welcoming you at RIVA Beach Club.',
  },
  failed: {
    icon: '!',
    accent: '#bf4139',
    background: '#fff0ed',
    title: 'Payment unsuccessful',
    message: 'We could not confirm this payment. Please contact our team before trying again if you were charged.',
  },
  pending: {
    icon: '…',
    accent: '#ad690d',
    background: '#fff3df',
    title: 'Payment verification pending',
    message: 'We are unable to confirm the payment yet. Please do not pay again until our team has checked your booking.',
  },
  unknown: {
    icon: '?',
    accent: '#657177',
    background: '#edf0f1',
    title: 'Booking not found',
    message: 'We could not find the booking reference. Please contact our team if you have completed a payment.',
  },
};

export default async function BookingPaymentPage({ searchParams }) {
  const params = await searchParams;
  const ref = typeof params?.ref === 'string' ? params.ref : '';
  const result = await getBookingStatus(ref);
  const view = content[result.status];
  const card = {
    width: '100%', maxWidth: 600, background: '#fff', color: '#223238',
    border: '1px solid #edf0f1', borderRadius: 22, padding: '38px 28px',
    boxShadow: '0 14px 40px rgba(34,50,56,.07)', textAlign: 'center',
    boxSizing: 'border-box',
  };
  return (
    <>
      <SiteHeader />
      <main style={{ background: '#f6f8f9', padding: '60px 16px 80px', minHeight: '65vh', display: 'grid', placeItems: 'center', fontFamily: '"Aaux Pro", "Plus Jakarta Sans", sans-serif' }}>
        <section style={card}>
          <span aria-hidden="true" style={{ display: 'inline-flex', width: 70, height: 70, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', color: view.accent, background: view.background, fontSize: 38, fontWeight: 800 }}>{view.icon}</span>
          <h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)', color: '#223238', margin: '20px 0 10px', lineHeight: 1.15 }}>{view.title}</h1>
          <p style={{ color: '#68777c', fontSize: 16, lineHeight: 1.65, margin: '0 0 24px' }}>{view.message}</p>
          {result.activity && (
            <div style={{ background: '#f6f8f9', borderRadius: 13, padding: 20, textAlign: 'left', marginBottom: 24 }}>
              <strong style={{ fontSize: 18, display: 'block', marginBottom: 15 }}>{result.activity}</strong>
              {result.date && <p style={{ margin: '8px 0' }}>Date: <strong>{result.date}</strong></p>}
              {result.time && <p style={{ margin: '8px 0' }}>Time: <strong>{result.time}</strong></p>}
              {result.quantity > 0 && <p style={{ margin: '8px 0' }}>Quantity: <strong>{result.quantity} {result.unit}</strong></p>}
              {result.orderId && <p style={{ margin: '8px 0', overflowWrap: 'anywhere' }}>Order reference: <strong>{result.orderId}</strong></p>}
              {typeof result.total === 'number' && <p style={{ margin: '8px 0' }}>{result.status === 'success' ? 'Total paid' : 'Booking total'}: <strong>AED {result.total.toFixed(2)}</strong></p>}
            </div>
          )}
          {result.status === 'pending' && ref && (
            <a href={'/booking-payment?ref=' + encodeURIComponent(ref)} style={{ display: 'inline-block', color: '#08788e', fontWeight: 700, marginBottom: 20, textDecoration: 'underline' }}>Check status again</a>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            <Link href="/book" style={{ display: 'inline-block', padding: '13px 20px', borderRadius: 10, background: '#ff9017', color: '#fff', fontWeight: 800, textDecoration: 'none' }}>Back to booking</Link>
            <a href="https://wa.me/971522495311" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '13px 20px', borderRadius: 10, background: '#223238', color: '#fff', fontWeight: 800, textDecoration: 'none' }}>Contact us</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

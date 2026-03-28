import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div style={{
      backgroundColor: 'var(--color-bg-dark)', 
      color: 'var(--color-text-light)', 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      textAlign: 'center',
      padding: '2rem',
      fontFamily: 'var(--font-sans)',
      gap: '2rem'
    }}>
      <div style={{ 
        width: '80px', height: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.3)', 
        display: 'flex', justifyContent: 'center', alignItems: 'center' 
      }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(3rem, 6vw, 4rem)' }}>תודה על פנייתך</h1>
      <p style={{ opacity: 0.7, maxWidth: '500px', fontSize: '1.2rem', lineHeight: 1.6 }}>פנייתך התקבלה בהצלחה ותיענה בהקדם. הצוות של רפאל פיסול שיער ייצור עמך קשר להשלמת תיאום התור והאבחון.</p>
      <Link href="/" style={{
        marginTop: '2rem',
        padding: '1rem 3rem',
        border: '1px solid rgba(255,255,255,0.3)',
        color: '#fff',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        transition: 'all 0.3s ease'
      }}>חזרה לעמוד הבית</Link>
    </div>
  );
}

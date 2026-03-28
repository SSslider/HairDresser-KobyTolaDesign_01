import Link from 'next/link';

export default function NotFound() {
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
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(5rem, 15vw, 12rem)', lineHeight: 1, margin: 0, opacity: 0.1 }}>404</h1>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 5vw, 3rem)' }}>הדף שחיפשת אינו קיים</h2>
      <p style={{ opacity: 0.7, maxWidth: '400px' }}>נראה שהגעת לאזור חסר צורה. אנו מזמינים אותך לחזור איתנו לארכיטקטורה של היופי.</p>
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

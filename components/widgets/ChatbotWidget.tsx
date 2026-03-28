'use client';
import { useState } from 'react';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'שלום! אני האסיסטנט החכם של רפאל פיסול שיער. תוכל לשאול אותי הכל על שירותים, מחירים ותורים.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add user message
    const msgs = [...messages, { role: 'user', text: input }];
    setMessages(msgs);
    setInput('');
    
    // Fake bot reply
    setTimeout(() => {
      setMessages([...msgs, { role: 'bot', text: 'לא מצאתי לקחת חלק מתשובה מדויקת בזמן אמת, אך נשמח אם תשאיר פרטים ונחזור אליך לייעוץ.' }]);
    }, 1000);
  };

  return (
    <>
      <button 
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem', // RTL puts it on the right
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-bg-light)',
          color: 'var(--color-text-dark)',
          border: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          cursor: 'pointer',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'transform 0.3s ease'
        }}
      >
        {open ? (
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        ) : (
           <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
        )}
      </button>

      {open && (
        <div style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: '350px',
          height: '500px',
          backgroundColor: '#111',
          border: '1px solid #333',
          borderRadius: '12px',
          zIndex: 9998,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
          overflow: 'hidden',
          fontFamily: 'var(--font-sans)'
        }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #222', backgroundColor: '#050505' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#fff' }}>רפאל פיסול שיער</h3>
            <span style={{ fontSize: '0.8rem', color: '#888' }}>שירות לקוחות זמין</span>
          </div>
          
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ 
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                backgroundColor: msg.role === 'user' ? '#fff' : '#222',
                color: msg.role === 'user' ? '#000' : '#fff',
                padding: '0.8rem 1rem',
                borderRadius: '8px',
                maxWidth: '85%',
                fontSize: '0.9rem',
                lineHeight: 1.5
              }}>
                {msg.text}
              </div>
            ))}
          </div>
          
          <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', borderTop: '1px solid #222', backgroundColor: '#050505' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="שאל אותי משהו..." 
              style={{ flex: 1, padding: '0.8rem', backgroundColor: '#222', border: 'none', color: '#fff', borderRadius: '4px 0 0 4px', outline: 'none' }} 
            />
            <button type="submit" style={{ padding: '0 1rem', backgroundColor: '#fff', color: '#000', border: 'none', cursor: 'pointer', borderRadius: '0 4px 4px 0', fontFamily: 'inherit', fontWeight: 'bold' }}>שלח</button>
          </form>
        </div>
      )}
    </>
  );
}

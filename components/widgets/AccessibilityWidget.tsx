'use client';
import { useState, useEffect } from 'react';

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [activeSettings, setActiveSettings] = useState<Record<string, boolean>>({});

  const toggleSetting = (settingClass: string) => {
    const isCurrentlyActive = document.body.classList.contains(settingClass);
    if (isCurrentlyActive) {
      document.body.classList.remove(settingClass);
      setActiveSettings(prev => ({ ...prev, [settingClass]: false }));
    } else {
      document.body.classList.add(settingClass);
      setActiveSettings(prev => ({ ...prev, [settingClass]: true }));
    }
  };

  const resetAll = () => {
    const classesToRemove = [
      'a11y-large-text', 'a11y-small-text', 'a11y-readable-font',
      'a11y-high-contrast', 'a11y-reverse-contrast', 'a11y-grayscale',
      'a11y-highlight-links', 'a11y-highlight-headings', 'a11y-stop-animations',
      'a11y-reading-mode', 'a11y-line-height', 'a11y-letter-spacing',
      'a11y-center-text', 'a11y-large-cursor'
    ];
    classesToRemove.forEach(cls => document.body.classList.remove(cls));
    setActiveSettings({});
    if (document.getElementById('a11y-reading-mask')) {
      document.getElementById('a11y-reading-mask')?.remove();
    }
  };

  const toggleReadingMask = () => {
    let mask = document.getElementById('a11y-reading-mask');
    if (mask) {
      mask.remove();
      setActiveSettings(prev => ({ ...prev, 'a11y-reading-mask': false }));
      document.removeEventListener('mousemove', updateMask);
    } else {
      mask = document.createElement('div');
      mask.id = 'a11y-reading-mask';
      mask.style.position = 'fixed';
      mask.style.top = '0';
      mask.style.left = '0';
      mask.style.width = '100vw';
      mask.style.height = '100vh';
      mask.style.pointerEvents = 'none';
      mask.style.zIndex = '999999';
      mask.style.background = 'rgba(0,0,0,0.7)';
      mask.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 45%, 0% 45%, 0% 55%, 100% 55%, 100% 100%, 0% 100%)';
      document.body.appendChild(mask);
      setActiveSettings(prev => ({ ...prev, 'a11y-reading-mask': true }));
      document.addEventListener('mousemove', updateMask);
    }
  };

  const updateMask = (e: MouseEvent) => {
    const mask = document.getElementById('a11y-reading-mask');
    if (mask) {
      const y = e.clientY;
      const top = y - 50;
      const bottom = y + 50;
      mask.style.clipPath = `polygon(0% 0%, 100% 0%, 100% ${top}px, 0% ${top}px, 0% ${bottom}px, 100% ${bottom}px, 100% 100%, 0% 100%)`;
    }
  };

  return (
    <>
      <button 
        onClick={() => setOpen(!open)}
        className="a11y-trigger"
        aria-label="פתח תפריט נגישות"
        style={{
          position: 'fixed', bottom: '2rem', left: '2rem',
          width: '55px', height: '55px', borderRadius: '50%',
          backgroundColor: '#0056b3', // Blue color requested
          color: '#ffffff', border: '2px solid #ffffff',
          boxShadow: '0 4px 15px rgba(0,0,0,0.5)', cursor: 'pointer',
          zIndex: 99999, display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'fixed', bottom: '6rem', left: '2rem',
          width: '320px', maxHeight: '70vh', overflowY: 'auto',
          backgroundColor: '#ffffff', color: '#121212',
          border: '1px solid #ddd', borderRadius: '12px', padding: '1.5rem',
          zIndex: 99998, boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          fontFamily: 'Assistant, sans-serif'
        }} role="dialog" aria-modal="true" aria-label="תפריט נגישות">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 700 }}>תפריט נגישות</h2>
            <button onClick={() => setOpen(false)} aria-label="סגור נגישות" style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#333' }}>&times;</button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            <Btn label="הגדלת טקסט" active={activeSettings['a11y-large-text']} onClick={() => toggleSetting('a11y-large-text')} />
            <Btn label="הקטנת טקסט" active={activeSettings['a11y-small-text']} onClick={() => toggleSetting('a11y-small-text')} />
            <Btn label="גופן קריא" active={activeSettings['a11y-readable-font']} onClick={() => toggleSetting('a11y-readable-font')} />
            <Btn label="ניגודיות גבוהה" active={activeSettings['a11y-high-contrast']} onClick={() => toggleSetting('a11y-high-contrast')} />
            <Btn label="ניגודיות הפוכה" active={activeSettings['a11y-reverse-contrast']} onClick={() => toggleSetting('a11y-reverse-contrast')} />
            <Btn label="מצב גווני אפור" active={activeSettings['a11y-grayscale']} onClick={() => toggleSetting('a11y-grayscale')} />
            <Btn label="הדגשת קישורים" active={activeSettings['a11y-highlight-links']} onClick={() => toggleSetting('a11y-highlight-links')} />
            <Btn label="הדגשת כותרות" active={activeSettings['a11y-highlight-headings']} onClick={() => toggleSetting('a11y-highlight-headings')} />
            <Btn label="עצירת אנימציות" active={activeSettings['a11y-stop-animations']} onClick={() => toggleSetting('a11y-stop-animations')} />
            <Btn label="מצב קריאה נוחה" active={activeSettings['a11y-reading-mode']} onClick={() => toggleSetting('a11y-reading-mode')} />
            <Btn label="ריווח שורות" active={activeSettings['a11y-line-height']} onClick={() => toggleSetting('a11y-line-height')} />
            <Btn label="ריווח אותיות" active={activeSettings['a11y-letter-spacing']} onClick={() => toggleSetting('a11y-letter-spacing')} />
            <Btn label="יישור למרכז" active={activeSettings['a11y-center-text']} onClick={() => toggleSetting('a11y-center-text')} />
            <Btn label="סמן עכבר מוגדל" active={activeSettings['a11y-large-cursor']} onClick={() => toggleSetting('a11y-large-cursor')} />
            <Btn label="מסכת קריאה" active={activeSettings['a11y-reading-mask']} onClick={toggleReadingMask} />
          </div>

          <button onClick={resetAll} style={{
            width: '100%', marginTop: '1.5rem', padding: '1rem',
            backgroundColor: '#d9534f', color: '#fff', border: 'none',
            borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '1rem'
          }}>
            איפוס הגדרות
          </button>
          
          <a href="#main" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', textDecoration: 'underline', color: '#0056b3', fontSize: '0.9rem' }}>
            דלג לתוכן מרכזי
          </a>
        </div>
      )}
    </>
  );
}

function Btn({ label, active, onClick }: { label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick} 
      style={{
        padding: '0.8rem 0.5rem',
        backgroundColor: active ? '#0056b3' : '#f0f0f0',
        color: active ? '#fff' : '#333',
        border: active ? '1px solid #0056b3' : '1px solid #ccc',
        borderRadius: '6px', cursor: 'pointer',
        fontSize: '0.8rem', fontWeight: 500,
        transition: 'all 0.2s ease',
        textAlign: 'center'
      }}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
